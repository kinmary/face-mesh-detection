let video;

let faceMesh;
let painting;

let faces = [];
let triangles = [];
let px = 0;
let py = 0;

function preload(){
  faceMesh = ml5.faceMesh({ maxFaces: 1, flipped: true});
}

function gotFaces(results){
  faces = results;
}

function mousePressed(){
  console.log(faces);
}

function setup() {
  createCanvas(640, 480);
  video = createCapture(VIDEO, {flipped: true});
  video.hide()
  
  faceMesh.detectStart(video, gotFaces);
  triangles = faceMesh.getTriangles();
}

function draw() {
  background(0); // image(video, 0, 0);
  video.loadPixels();
  
  for(let face of faces){
    /*for(let i = 0; i < face.keypoints.length; i++){
      let keypoint = face.keypoints[i];
      fill(255, 255, 0);
      noStroke();
      circle(keypoint.x, keypoint.y, 4);
    }*/
    
    randomSeed(5);
    beginShape(TRIANGLES);
    for(let i = 0; i < triangles.length; i++){
      let tri = triangles[i];
      let [a, b, c] = tri;
      let pointA = face.keypoints[a];
      let pointB = face.keypoints[b];
      let pointC = face.keypoints[c];
      
      // stroke(255, 255, 0);
      // noFill();
      
      // noStroke();
      // fill(random(255), random(255), random(255));
      
      let cx = pointA.x + pointB.x + pointC.x;
      let cy = pointA.y + pointB.y + pointC.y;
      
      cx /= 3;
      cy /= 3;
      
      let index = floor(cx) + floor(cy) * video.width;
      index *= 4;
      let rCol = video.pixels[index];
      let bCol = video.pixels[index + 1];
      let gCol = video.pixels[index + 2];
      
      noStroke();
      fill(rCol, bCol, gCol);
      
      vertex(pointA.x, pointA.y);
      vertex(pointB.x, pointB.y);
      vertex(pointC.x, pointC.y);
    }
    endShape();
  }
    
}