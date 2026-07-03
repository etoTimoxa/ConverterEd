import { convert } from '../utils/converter';
import { formatNumber } from '../utils/formatNumber';
import { QUICK_TABLE_VALUES } from '../constants';

export default function QuickTable({ categoryKey, fromKey, toKey, fromUnit, toUnit, precision }) {
  const values = QUICK_TABLE_VALUES.filter((v) => {
    if (categoryKey === 'temperature') return v >= -50 && v <= 200;
    if (categoryKey === 'shoe' || categoryKey === 'clothing') return false;
    return true;
  }).slice(0, 5);

  if (values.length === 0) return null;

  return (
    <div className="quick-table">
      <h3 className="quick-table-title">Быстрая таблица</h3>
      <table>
        <tbody>
          {values.map((v) => {
            const result = convert(v, fromKey, toKey, categoryKey);
            return (
              <tr key={v}>
                <td>
                  {v} {fromUnit.abbr}
                </td>
                <td>=</td>
                <td>
                  {formatNumber(result, precision)} {toUnit.abbr}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
