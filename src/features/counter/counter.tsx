import React from "react";

type Props = {
  name: string;
};

const MyComponent = ({ name }: Props) => {
  return <div>{name}</div>;
};

export default MyComponent;