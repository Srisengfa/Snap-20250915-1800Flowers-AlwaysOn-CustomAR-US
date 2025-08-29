
//------------------------------------------------------------------//
//----------------------- CAMERA EVENTS ----------------------------//
//------------------------------------------------------------------//

//@input SceneObject[] frontItems
//@input SceneObject[] backItems


var backCamEvent = script.createEvent("CameraBackEvent");
backCamEvent.bind(function (eventData) {
    for (var i = 0; i <script.backItems.length; i++) {
      script.backItems[i].enabled = true;
    }
    for (var i = 0; i <script.frontItems.length; i++) {
      script.frontItems[i].enabled = false;
    }
});

var frontCamEvent = script.createEvent("CameraFrontEvent");
frontCamEvent.bind(function (eventData) {
    for (var i = 0; i <script.backItems.length; i++) {
      script.backItems[i].enabled = false;
    }
    for (var i = 0; i <script.frontItems.length; i++) {
      script.frontItems[i].enabled = true;
    }
});


//------------------------------------------------------------------//
//-----------------------HELPER FUNCTIONS---------------------------//
//------------------------------------------------------------------//

function runDelayedTween(object, delay, tweenName) {
    var delayedEvent = script.createEvent("DelayedCallbackEvent");
    delayedEvent.bind(function() {
        tweenManager.startTween(object, tweenName);
    });
    delayedEvent.reset(delay);
}

function delayedAudio(action, audio, delay, times) {
    var delayedEvent = script.createEvent("DelayedCallbackEvent");
    delayedEvent.bind(function() {
        if (action == "play") {
            audio.play(times);
        } else {
            if (audio.isPlaying()) {
                audio.stop(true);
            }
        }        
    });
    delayedEvent.reset(delay);
}

function delay(time, callback) {
    var delayedEvent = script.createEvent("DelayedCallbackEvent");
    delayedEvent.bind(callback);
    delayedEvent.reset(time);
}

function delayedEnabled(object, status, delay) {
    var delayedEvent = script.createEvent("DelayedCallbackEvent");
    delayedEvent.bind(function() {
        object.enabled = status;  
    });
    delayedEvent.reset(delay);
}