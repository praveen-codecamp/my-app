import React, { useState } from 'react';
import { useCreateFormMutation } from '../store/formStore';

const CreateForm: React.FC = () => {
  const [formName, setFormName] = useState('');
  const [createForm] = useCreateFormMutation();

  const handleSubmit = async () => {
    await createForm({ name: formName });
    setFormName('');
  };

  return (
    <div>
      <h2>Create Form</h2>
      <input
        type="text"
        value={formName}
        onChange={(e) => setFormName(e.target.value)}
      />
      <button onClick={handleSubmit}>Create</button>
    </div>
  );
};

export default CreateForm;
