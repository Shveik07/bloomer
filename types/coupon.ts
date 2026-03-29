export type Coupon = {
  id: number;
  codeName: string;
  discount: number;
  validUntil: string;
  description: string | null;
};
