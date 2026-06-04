var config = {
    content: [{
      type: 'component',
      componentName: 'testComponent',
      componentState: { label: 'Hello!' }
    }]
  };

  
function test_settings() {
    var myLayout = new GoldenLayout(config);
    myLayout.registerComponent( 'testComponent', function( container, componentState ){
        container.getElement().html( '<h2>Reactかけない()</h2>' );
    });
    myLayout.init();
}
