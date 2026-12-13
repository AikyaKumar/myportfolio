/** URL of a file in public/assets. Relative to the page, so it works on GitHub project pages and custom domains. */
export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;
