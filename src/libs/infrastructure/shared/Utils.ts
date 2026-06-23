class Utils {
  public StringFormat = (value: string, ...args: any[]): string => {
    if (!args || args.length === 0) return value;

    return value.replace(/{(\d+)}/g, (match: string, number: string) => {
      const index = parseInt(number, 10);
      return typeof args[index] !== "undefined" ? args[index] : match;
    });
  };
}

export default new Utils();
