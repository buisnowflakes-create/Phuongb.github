const recordBtn = document.getElementById("recordBtn");
const recordingStatus = document.getElementById("recordingStatus");

let isRecording = false;

recordBtn.addEventListener("click", () => {

  if(!isRecording){

    isRecording = true;

    recordBtn.innerText = "Stop Recording";

    recordingStatus.innerText = "🎙️ Recording...";

  }else{

    isRecording = false;

    recordBtn.innerText = "Start Recording";

    recordingStatus.innerText = "✅ Recording Finished";

    fakeAIAnalysis();
  }

});

function fakeAIAnalysis(){

  console.log("Analyzing speaking...");

  // future OpenAI API integration

}

/*

==============================
OPENAI PROMPT TEMPLATE
==============================

You are a professional IELTS Speaking examiner.

Evaluate the candidate using official IELTS criteria.

Provide:
- Overall band
- Grammar corrections
- Vocabulary improvements
- Pronunciation issues
- Linking sound analysis
- Vietnamese feedback

*/
