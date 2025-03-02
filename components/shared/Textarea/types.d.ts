export type Props = {
  label: string;
  name: string;
  language?: string;
  className?: string;
} & React.HTMLProps<HTMLTextAreaElement>;
