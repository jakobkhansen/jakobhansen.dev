use std::env;

use cooklang::{Converter, CooklangParser, Extensions};
use url::form_urlencoded;
use vercel_runtime::{run, service_fn, Error, Request, Response, ResponseBody};

#[tokio::main]
async fn main() -> Result<(), Error> {
    run(service_fn(handler)).await
}

pub async fn handler(req: Request) -> Result<Response<ResponseBody>, Error> {
    // The URI may be path-only, so read `id` from the query string and fall
    // back to the last path segment.
    let recipe_name = req
        .uri()
        .query()
        .and_then(|query| {
            form_urlencoded::parse(query.as_bytes())
                .find(|(key, _)| key == "id")
                .map(|(_, value)| value.into_owned())
        })
        .or_else(|| {
            req.uri()
                .path()
                .rsplit('/')
                .next()
                .filter(|segment| !segment.is_empty())
                .map(str::to_string)
        })
        .unwrap();

    let root = env::current_dir().unwrap();
    let folder = root.join("data/recipes");
    let file = folder.join(format!("{}.cook", recipe_name));

    let contents = std::fs::read_to_string(file).unwrap();

    let parser = CooklangParser::new(Extensions::all(), Converter::default());

    let recipe = parser.parse(&contents).unwrap_output();

    let json = serde_json::to_string(&recipe).unwrap();

    Ok(Response::builder()
        .status(200)
        .header("Content-Type", "application/json")
        .body(json.into())?)
}
