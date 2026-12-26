// Project groups, used by the Projects page filter and the card labels. Separate from each project's `domain`, which sets its colours.
export const categories: Record<string, { label: string; slugs: string[] }> = {
  llm: { label: 'LLMs & Agents', slugs: ['casetune', 'clearcase', 'offerlane', 'labmate', 'preppal', 'scholarstack', 'infercert-agent'] },
  ml: { label: 'ML & Deep Learning', slugs: ['nextplay', 'skyroute', 'holdingsalpha', 'qualcomm-rf-model'] },
  vision: { label: 'Computer Vision', slugs: ['star-lab', 'food2recipe-vlm'] },
  systems: { label: 'Systems', slugs: ['hotpath', 'connect'] },
};
export const categoryOf = (slug: string) => Object.keys(categories).find(k => categories[k].slugs.includes(slug));
