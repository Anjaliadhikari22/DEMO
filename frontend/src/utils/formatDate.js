import { format } from 'date-fns';

export const formatDisplayDate = (date = new Date(), pattern = 'PPP') =>
  format(date, pattern);
