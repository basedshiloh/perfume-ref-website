export interface NotePyramid {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Dupe {
  slug: string;
  dupeName: string;
  dupeBrand: string;
  originalName: string;
  originalBrand: string;
  similarityScore: number;
  priceDupe: string;
  priceOriginal: string;
  notes: NotePyramid;
  longevity: string;
  sillage: string;
  bestFor: string[];
  rating: number;
  ratingCount: number;
  summary: string;
  fullReview: string[];
  pros: string[];
  cons: string[];
  affiliateKey: string;
  sources: { title: string; url: string }[];
}
