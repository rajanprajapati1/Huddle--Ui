'use client'
import { createTheme, ThemeProvider } from '@mui/material/styles'

const theme = createTheme({
 typography: {
  allVariants: {
   fontFamily: 'Manrope, sans-serif',
  },
 }
})

export default function ThemeRegistry({ children }) {
 return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
