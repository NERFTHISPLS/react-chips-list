export interface ChipsItem {
  id: string;
  label: string;
}

export type ChipsItemId = ChipsItem['id'];

export type ChipsList = 'multi' | 'single';
