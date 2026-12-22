import { ruRU } from '@mui/x-data-grid/locales'

export const gridLocaleText = {
  ...ruRU.components.MuiDataGrid.defaultProps.localeText,
  paginationDisplayedRows: ({ from, to, count }) => (
    `${from}–${to} из ${count !== -1 ? count : `более ${to}`}`
  ),
}
