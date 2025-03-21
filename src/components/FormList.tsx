import React from 'react';
import { useGetFormsQuery } from '../store/formStore';

const FormList: React.FC = () => {
  const { data: forms, error, isLoading } = useGetFormsQuery();

  if (isLoading) return <p>isLoading...</p>;
  if (error) return <p>Error fetching forms</p>;

  return (
    <div>
      <h2>Forms</h2>
      <ul>
        {forms?.map((form) => (
          <li key={form.id}>{form.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default FormList;
