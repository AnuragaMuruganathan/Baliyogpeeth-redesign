"use client";

import { useSearchParams } from "next/navigation";
import { book } from "@/data/pages";
import EnquiryForm from "@/components/EnquiryForm";

const courseBySlug: Record<string, string> = {
  "100-hour-yoga-teacher-training-in-bali": "100 Hour Yoga Teacher Training",
  "200-hour-yoga-teacher-training-in-bali": "200 Hour Yoga Teacher Training",
  "200-hour-yoga-and-ayurveda-training-in-bali": "200 Hour Yoga & Ayurveda Course",
  "300-hour-yoga-teacher-training-in-bali": "300 Hour Yoga Teacher Training",
  "500-hour-yoga-teacher-training-in-bali": "500 Hour Yoga Teacher Training",
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "01 Nov - 21 Nov 2026" -> "November, 2026" to match the date dropdown. */
function toMonthOption(range: string | null) {
  const m = range?.match(/^\d{2} (\w{3}) .* (\d{4})$/);
  if (!m) return undefined;
  const i = months.indexOf(m[1]);
  return i < 0 ? undefined : `${monthNames[i]}, ${m[2]}`;
}

export default function BookForm() {
  const params = useSearchParams();
  const course = courseBySlug[params.get("course") ?? ""];
  const date = toMonthOption(params.get("date"));
  const dateField = book.fields.find((f) => f.name === "course-date");
  const hasDate = date && dateField?.options?.some((o) => o.value === date);

  return (
    <EnquiryForm
      fields={book.fields}
      subject="Course booking request - Bali Yogpeeth"
      submitLabel="Send booking request"
      defaults={{ ...(course && { course }), ...(hasDate && { "course-date": date }) }}
    />
  );
}
