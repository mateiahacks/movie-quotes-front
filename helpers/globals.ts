/* eslint-disable @typescript-eslint/no-explicit-any */
export const objectToFormData = (
  obj: Record<string, any>,
  formData = new FormData(),
  parentKey = ""
): FormData => {
  Object.entries(obj).forEach(([key, value]) => {
    const fieldName = parentKey ? `${parentKey}[${key}]` : key;

    if (value === "" || value === null || value === undefined) {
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

export function storageImgUrl(image: string) {
  return `${process.env.BACKEND_URL}${image}`;
}
