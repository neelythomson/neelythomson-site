import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Ten questions about the marketing you inherited.";
export default function Image() {
  return ogImage({ label: "For a new CEO", title: "Ten questions about the marketing you inherited.", sub: "Answer yes or no. Every no is something to settle before you set a pipeline target or hire." });
}
