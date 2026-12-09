export type NotificationItem = {
  id: string;
  type: "announcement" | "post" | "publication";
  title: string;
  /** ISO date */
  date: string;
  href?: string;
};
