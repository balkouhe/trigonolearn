import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TriangleCurseur from './TriangleCurseur.jsx';
import CercleTrigo from './CercleTrigo.jsx';
import TriangleVocabulaire from './TriangleVocabulaire.jsx';
import TableauRemarquable from './TableauRemarquable.jsx';
import SchemaRenderer from './SchemaRenderer.jsx';

describe('TriangleCurseur', () => {
  it('affiche cos/sin/tan et reagit au curseur', () => {
    render(<TriangleCurseur defaultAngle={60} />);
    // cos(60) = 0,50
    expect(screen.getByText('0,50')).toBeInTheDocument();

    const slider = screen.getByRole('slider');
    fireEvent.change(slider, { target: { value: '0' } });
    // cos(0)=1,00, sin(0)=0,00
    expect(screen.getByText('1,00')).toBeInTheDocument();
  });

  it('affiche l angle complementaire quand demande', () => {
    render(<TriangleCurseur defaultAngle={30} showComplement />);
    expect(screen.getByText(/90−x = 60°/)).toBeInTheDocument();
  });
});

describe('CercleTrigo', () => {
  it('la somme cos²+sin² vaut toujours 1,00', () => {
    render(<CercleTrigo defaultAngle={123} />);
    expect(screen.getByText('1,00')).toBeInTheDocument();
  });
});

describe('TriangleVocabulaire', () => {
  it('bascule l angle selectionne', () => {
    render(<TriangleVocabulaire />);
    const btnB = screen.getByRole('button', { name: /Angle B/ });
    expect(btnB).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(btnB);
    expect(btnB).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('TableauRemarquable', () => {
  it('montre la valeur exacte de la colonne choisie', () => {
    render(<TableauRemarquable defaultAngle={45} />);
    // cos(45) et sin(45) = √2/2 (apparait deux fois)
    expect(screen.getAllByText('√2/2').length).toBeGreaterThanOrEqual(2);
  });
});

describe('SchemaRenderer', () => {
  it('ne rend rien si schema null', () => {
    const { container } = render(<SchemaRenderer schema={null} />);
    expect(container.querySelector('svg')).toBeNull();
  });
  it('rend un svg pour un schema connu', () => {
    const { container } = render(<SchemaRenderer schema="triangle_rect_angle_marque" />);
    expect(container.querySelector('svg')).not.toBeNull();
  });
});
