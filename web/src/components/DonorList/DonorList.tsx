import type { DonorListProps } from './DonorList.props';
import type { FC } from 'react';

const COLUMNS = 4;

export const DonorList: FC<DonorListProps> = ({ names }) => {
  if (!names.length) {
    return null;
  }

  const rows = [];

  for (let index = 0; index < names.length; index += COLUMNS) {
    rows.push(names.slice(index, index + COLUMNS));
  }

  return (
    <div className='table-responsive'>
      <table className='table table-bordered' aria-label='Private donors'>
        <tbody>
          {rows.map((row) => {
            return (
              <tr key={row[0]}>
                {row.map((name) => {
                  return <td key={name}>{name}</td>;
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
