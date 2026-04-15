export type KpiCardType = "blue" | "orange" | "green" | "red";

export interface KpiItem {
  title: string;
  value: string;
  change: string;
  type: KpiCardType;
}

export interface JobItem {
  title: string;
  desc: string;
  time: string;
}

export interface UpdateItem {
  title: string;
  desc: string;
  time: string;
  color: string;
}
