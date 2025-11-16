document.querySelectorAll('.like-target')
  .forEach((domContainer, i) => {
    const root = ReactDOM.createRoot(domContainer);

    const button = React.createElement(
      'button',
      {
        onClick: () => { console.log(`liked button ${i+1}`); }
      },
      'Like'
    );

    root.render(button);
  });
