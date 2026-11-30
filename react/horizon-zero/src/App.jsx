import React, { useEffect, useRef } from 'react';
import sceneDocument from './scene-document.js';
import map_model_data_0 from './data/map-model-data-1.js';
import map_model_data_1 from './data/map-model-data-2.js';
import map_model_data_2 from './data/map-model-data-3.js';
import map_model_data_3 from './data/map-model-data-4.js';
import map_model_data_4 from './data/map-model-data-5.js';
import map_model_data_5 from './data/map-model-data-6.js';
import shuttle_data_0 from './data/shuttle-data-1.js';
import shuttle_data_1 from './data/shuttle-data-2.js';
import shuttle_data_2 from './data/shuttle-data-3.js';
import shuttle_data_3 from './data/shuttle-data-4.js';
import shuttle_data_4 from './data/shuttle-data-5.js';

// The scene is an opaque, self-contained document (three.js engine with its own CSS and
// model data). It is mounted as one iframe, exactly as the original shell does, and torn
// down completely on unmount.
const source = sceneDocument.replace('__HORIZON_map-model-data__', [map_model_data_0.data, map_model_data_1.data, map_model_data_2.data, map_model_data_3.data, map_model_data_4.data, map_model_data_5.data].join('')).replace('__HORIZON_shuttle-data__', [shuttle_data_0.data, shuttle_data_1.data, shuttle_data_2.data, shuttle_data_3.data, shuttle_data_4.data].join(''));

const HOST_STYLE = { width: '100%', height: '100dvh', overflow: 'hidden' };

export default function HorizonZero() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    const frame = document.createElement('iframe');
    frame.title = 'HORIZON/0 space racing experience';
    frame.setAttribute('allow', 'fullscreen; autoplay');
    frame.style.cssText = 'display:block;width:100%;height:100dvh;border:0';
    frame.srcdoc = source;
    host.appendChild(frame);
    return () => {
      // Navigating the frame to about:blank destroys the scene document and with it every
      // listener, animation frame and timer the engine registered.
      frame.srcdoc = '';
      frame.remove();
    };
  }, []);

  return <div ref={hostRef} style={HOST_STYLE} />;
}
