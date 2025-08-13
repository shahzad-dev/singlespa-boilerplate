import React from 'react';
import './root.component.css';

interface RootProps {
  name?: string;
  [key: string]: any;
}

export default function Root(props: RootProps) {
  return (
    <div>
      <h1>Hello World!</h1>
      <p>Welcome to {props.name || 'React App'}</p>
    </div>
  );
}
