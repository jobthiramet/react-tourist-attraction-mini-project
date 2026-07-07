export const pageClasses = {
  root: "min-h-screen bg-[#f6f7f8] px-6 py-10 text-slate-900",
  container: "mx-auto max-w-6xl",
  resultsContainer: "mx-auto mt-8 max-w-6xl space-y-2",
};

export const headerClasses = {
  title: "text-center text-6xl font-extrabold text-sky-500",
};

export const searchFieldClasses = {
  wrapper: "mx-auto mt-8 max-w-4xl",
  label: "text-base text-slate-700",
  input:
    "mt-2 w-full border-b border-slate-300 bg-transparent p-2 text-center text-xl outline-none placeholder:text-slate-400 focus:border-sky-400",
};

export const tripCardClasses = {
  container: "grid grid-cols-[220px_1fr_auto] gap-5 py-6",
  title: "text-[34px] font-bold leading-tight text-slate-800",
  titleLink: "hover:text-sky-600",
  description: "mt-2 text-xl leading-relaxed text-slate-500",
  readMoreLink: "mt-1 inline-block text-xl font-semibold text-sky-500 hover:underline",
  shareLink:
    "mt-auto inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-sky-400 text-sky-500 hover:bg-sky-50",
};

export const tripPhotoClasses = {
  mainPhoto: "h-40 w-full rounded-3xl object-cover",
  thumbnailGallery: "mt-3 flex gap-3",
  thumbnail: "h-16 w-20 rounded-xl object-cover",
};

export const categoryListClasses = {
  wrapper: "mt-2 text-sm text-slate-600",
  label: "mr-1",
  categoryButton: "underline underline-offset-2 hover:text-sky-600",
};

export const feedbackMessageClasses = {
  base: "text-center",
  info: "text-slate-500",
  error: "text-red-500",
};
