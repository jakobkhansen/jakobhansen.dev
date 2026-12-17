export type Recipe = {
  metadata: {
    map: {
      title: string;
      filename?: string;
      description: string;
      tags: string[];
      source?: string;
    };
  };
  ingredients: Ingredient[];
  sections: Section[];
  cookware: Cookware[];
  inline_quantities: InlineQuantity[];

  // custom
  extra?: {
    filteredIngredients?: Ingredient[];
  };
};

export type Ingredient = {
  name: string;
  modifiers: string;
  note?: string;
  quantity?: Quantity;
  alias?: string;

  // custom
  extra?: {
    section?: number;
  };
};

export type Quantity = {
  value: QuantityValue;
  unit?: string;
};

export type InlineQuantity = {
  value: Value;
  unit?: string;
};

type QuantityValue =
  | {
      value: Value;
      type: "fixed";
    }
  | {
      values: Value[];
      type: "many";
    }
  | NumberValue;

export type Value =
  | { value: NumberValue; type: "number" }
  | { value: string; type: "string" }
  | { start: number; end: number; type: "range" };

export type NumberValue =
  | {
      type: "fraction";
      value: {
        whole: number;
        num: number;
        den: number;
        err: string;
      };
    }
  | {
      type: "regular";
      value: number;
    };

export type Section = {
  name: string | null;
  content: SectionContent[];
};

export type SectionContent = {
  type: "step";
  value: SectionStep;
};

export type SectionStep = {
  items: StepItem[];
};

export type StepItem =
  | {
      type: "text";
      value: string;
    }
  | {
      type: "ingredient";
      index: number;
    }
  | {
      type: "cookware";
      index: number;
    }
  | {
      type: "inlineQuantity";
      index: number;
    };

export type Cookware = {
  name: string;
};
