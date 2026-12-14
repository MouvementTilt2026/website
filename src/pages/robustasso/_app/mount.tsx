import { createRoot } from 'react-dom/client';
import { RobustAssoApp } from './RobustAssoApp';

const container = document.getElementById('app')!;
createRoot(container).render(<RobustAssoApp {...JSON.parse(container.dataset['props']!)} />);
