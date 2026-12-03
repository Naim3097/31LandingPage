export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const formatRM = (n: number) => `RM${n.toLocaleString("en-MY")}`;
