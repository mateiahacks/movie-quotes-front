/* eslint-disable @typescript-eslint/no-explicit-any */
export const objectToFormData = (
  obj: Record<string, any>,
  formData = new FormData(),
  parentKey = ""
): FormData => {
  Object.entries(obj).forEach(([key, value]) => {
    const fieldName = parentKey ? `${parentKey}[${key}]` : key;

    if (!value) {
      return;
    }

    if (
      typeof value === "object" &&
      !(value instanceof File) &&
      !(value instanceof Blob)
    ) {
      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          objectToFormData({ [`${key}[${index}]`]: item }, formData, parentKey);
        });
      } else if (Object.keys(value).length > 0) {
        objectToFormData(value, formData, fieldName);
      }
    } else {
      formData.append(fieldName, value);
    }
  });

  return formData;
};

export function timeAgo(utcString: string): string {
  const date = new Date(utcString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return `${diffInSeconds} seconds ago`;
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} min ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hours ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} days ago`;
}
