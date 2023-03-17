import { NativeDateAdapter } from "@angular/material";

export class JPDateAdapter extends NativeDateAdapter {
    getDateNames(): string[] {
      return Array.from(Array(31), (v, k) => `${k + 1}`);
    }
  }