export type Props = {
  quote: Quote;
  handleDelete: function;
  isDeleting: boolean;
  toggleShowEditForm: () => void;
  toggleShowView: () => void;
};
