import { API_BASE_URL } from "../constants/config";

export async function fetchTripsByKeywords(keywords) {
  const response = await fetch(
    `${API_BASE_URL}/trips?keywords=${encodeURIComponent(keywords)}`,
  );
  const responseBody = await response.json();

  if (!response.ok) {
    throw new Error(responseBody.message || "โหลดข้อมูลไม่สำเร็จ");
  }

  return responseBody.data ?? [];
}
