import { kitIconResponse } from "@/lib/kitIcon";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return kitIconResponse(32);
}
