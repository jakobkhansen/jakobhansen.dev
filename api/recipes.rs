use std::{
    env,
    fs::{read_dir, read_to_string},
};

use cooklang::{Converter, CooklangParser, Extensions};
use vercel_runtime::{run, service_fn, Error, Request, Response, ResponseBody};

#[tokio::main]
async fn main() -> Result<(), Error> {
    run(service_fn(handler)).await
}

pub async fn handler(_req: Request) -> Result<Response<ResponseBody>, Error> {
    let root = env::current_dir().unwrap();
    let folder = root.join("data/recipes");

    let files = match read_dir(folder.clone()) {
        Ok(files) => files,
        Err(error) => {
            println!("{:?} {:?}", error, folder);
            panic!()
        }
    };
    let cookfiles = files
        .filter_map(|file| {
            let file = file.unwrap();
            let path = file.path();
            if path.extension().unwrap() == "cook" {
                Some(path)
            } else {
                None
            }
        })
        .collect::<Vec<_>>();

    let parser = CooklangParser::new(Extensions::all(), Converter::default());
    let recipes = cookfiles
        .iter()
        .map(|file| {
            let contents = read_to_string(file).unwrap();
            let mut recipe = parser.parse(&contents).unwrap_output();

            recipe.metadata.map.insert(
                "filename".into(),
                file.file_name()
                    .unwrap()
                    .to_str()
                    .unwrap()
                    .to_string()
                    .into(),
            );

            recipe
        })
        .collect::<Vec<_>>();

    let json = serde_json::to_string(&recipes).unwrap();

    Ok(Response::builder()
        .status(200)
        .header("Content-Type", "application/json")
        .body(json.into())?)
}
