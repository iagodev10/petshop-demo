import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'styled-components';
import { tema } from '../config/tema';
import { GlobalStyle } from '../styles/GlobalStyle';
import { AgendamentoProvider } from '../features/agenda/AgendamentoContext';
import { PedidoProvider } from '../features/catalogo/PedidoContext';

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: false } },
});

export function Providers({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={tema}>
        <GlobalStyle />
        <BrowserRouter>
          <AgendamentoProvider>
            <PedidoProvider>{children}</PedidoProvider>
          </AgendamentoProvider>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}