import React from "react";
import useGetFormsQuery from "../store/formStore";

const FormList: React.FC = () => {
  const formState = useGetFormsQuery(undefined, {
    skip: false,
    type: "",
  });

  const forms = formState.forms;
  const error = formState.error || null;
  const isLoading = formState.isLoading || false;

  if (isLoading) return <p>isLoading...</p>;
  if (error) return <p>Error fetching forms</p>;

  return (
    <div>
      <h2>Forms</h2>
      <ul>
        {forms?.map(
          (form: {
            id: React.Key | null | undefined;
            name:
              | string
              | number
              | bigint
              | boolean
              | React.ReactElement<
                  unknown,
                  string | React.JSXElementConstructor<any>
                >
              | Iterable<React.ReactNode>
              | React.ReactPortal
              | Promise<
                  | string
                  | number
                  | bigint
                  | boolean
                  | React.ReactPortal
                  | React.ReactElement<
                      unknown,
                      string | React.JSXElementConstructor<any>
                    >
                  | Iterable<React.ReactNode>
                  | null
                  | undefined
                >
              | null
              | undefined;
          }) => (
            <li key={form.id}>{form.name}</li>
          )
        )}
      </ul>
    </div>
  );
};

export default FormList;
