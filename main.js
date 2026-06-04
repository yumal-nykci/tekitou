var vscodeelem = {
  content: [{
    type: 'row',
    content: [
      {
        type: 'column',
        content: [
          { type: 'component', componentName: 'testComponent', componentState: { label: 'A1' } },
          { type: 'component', componentName: 'testComponent', componentState: { label: 'A2' } }
        ]
      },
      {
        type: 'component',
        componentName: 'testComponent',
        componentState: { label: 'B' }
      }
    ]
  }]
};

function test_settings() {
  var myLayout = new GoldenLayout(
    vscodeelem,
    document.getElementById('layoutContainer')
  );

  myLayout.registerComponent('testComponent', function(container, state) {
    container.getElement()[0].innerHTML =
      '<h2>' + state.label + '</h2>';
  });

  myLayout.init();
}

test_settings();