export type Recipe = {
  metadata: {
    map: {
      title: string;
      filename?: string;
      description: string;
      tags: string[];
      source?: string;
      sourceLink?: string;
    };
  };
  ingredients: Ingredient[];
  sections: Section[];
  cookware: Cookware[];
  inline_quantities: InlineQuantity[];
  timers: Timer[];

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

export type Timer = {
  name?: string;
  quantity: Quantity;
};

type QuantityValue =
  | FixedValue
  | {
      values: Value[];
      type: "many";
    }
  | NumberValue;

export type FixedValue = {
  value: Value;
  type: "fixed";
};

export type Value =
  | { value: NumberValue; type: "number" }
  | { value: string; type: "string" }
  | { value: RangeValue; type: "range" };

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

type RangeValue = {
  start: NumberValue;
  end: NumberValue;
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
    }
  | {
      type: "timer";
      index: number;
    };

export type Cookware = {
  name: string;
};
