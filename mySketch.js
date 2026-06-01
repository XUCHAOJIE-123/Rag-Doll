 float depth;
float gravity = 0.01;
float springSpacing = 10;
float wallSpringRate = 1000;
float wallDamping = 200;
float gripSpringRate = 10000;
float gripDamping = 1000;
float springRate = 1000;
float damping = 100;
float jointSpringRate = 0.08;//10000;
float jointDamping = 0.04;//10000;
float jointAngularSpringRate = 0.5;//5000000;
float jointAngularDamping = 0.25;//10000000;
float initialRandomVelocity = 0.1;
int iterationsPerFrame = 5;
boolean showBoundingBoxes = false;
PVector cameraLocation;
bodyPart[] partList;
joint[] jointList;
void setup(){
	size(800, 700, OPENGL);
	depth = height;
	cameraLocation = new PVector(width/2, height/2, width*5/8);
	partList = new bodyPart[16];
	jointList = new joint[15];
	// https://brownstudio12.files.wordpress.com/2012/03/human_standard_l.jpg
	bodyPart head = new bodyPart(61, 87, 77);
	head.orient.location.y = head.size.y/2;
	partList[0] = head;
	bodyPart neck = new bodyPart(55, 35, 55);
	neck.alignTo(head, 0, 1, 0);
	partList[1] = neck;
	jointList[0] = new joint(head, neck);
	jointList[0].alignTo(head, 0, 1, 0);
	jointList[0].translate(0, -15, 0);
	jointList[0].constrainX(-PI/3, 0);
	jointList[0].constrainY(-PI/6, PI/6);
	jointList[0].constrainZ(-PI/8, PI/8);
	// jointList[0].constrainFully();
	bodyPart trunk = new bodyPart(131, 152, 90);
	trunk.alignTo(neck, 0, 1, 0);
	partList[2] = trunk;
	jointList[1] = new joint(neck, trunk);
	jointList[1].alignTo(neck, 0, 1, 0);
	jointList[1].translate(0, 22, 0);
	jointList[1].constrainX(0, PI/3);
	jointList[1].constrainY(-PI/6, PI/6);
	jointList[1].constrainZ(0, 0);
	bodyPart hip = new bodyPart(131, 52, 90);
	hip.alignTo(trunk, 0, 1, 0);
	partList[3] = hip;
	jointList[2] = new joint(trunk, hip);
	jointList[2].alignTo(hip, 0, -1, 0);
	jointList[2].constrainX(0, PI/6);
	jointList[2].constrainY(-PI/4, PI/4);
	jointList[2].constrainZ(0, 0);
	bodyPart upperLegR = new bodyPart(65.5, 167, 65.5);
	upperLegR.alignTo(hip, 0, 1, 0);
	upperLegR.orient.location.x += 32.75;
	partList[4] = upperLegR;
	jointList[3] = new joint(hip, upperLegR);
	jointList[3].alignTo(upperLegR, 0, -1, 0);
	jointList[3].constrainX(0, 98*PI/180);
	jointList[3].constrainY(0, PI/4);
	jointList[3].constrainZ(-PI/4, 0);
	bodyPart upperLegL = new bodyPart(65.5, 167, 65.5);
	upperLegL.alignTo(hip, 0, 1, 0);
	upperLegL.orient.location.x -= 32.75;
	partList[5] = upperLegL;
	jointList[4] = new joint(hip, upperLegL);
	jointList[4].alignTo(upperLegL, 0, -1, 0);
	jointList[4].constrainX(0, 98*PI/180);
	jointList[4].constrainY(-PI/4, 0);
	jointList[4].constrainZ(0, PI/4);
	bodyPart lowerLegR = new bodyPart(46, 162, 46);
	lowerLegR.alignTo(upperLegR, 0, 1, 0);
	partList[6] = lowerLegR;
	jointList[5] = new joint(upperLegR, lowerLegR);
	jointList[5].alignTo(upperLegR, 0, 1, 0);
	jointList[5].constrainX(-PI/2, 0);
	jointList[5].constrainY(0, 0);
	jointList[5].constrainZ(-PI/16, PI/16);
	bodyPart lowerLegL = new bodyPart(46, 162, 46);
	lowerLegL.alignTo(upperLegL, 0, 1, 0);
	partList[7] = lowerLegL;
	jointList[6] = new joint(upperLegL, lowerLegL);
	jointList[6].alignTo(upperLegL, 0, 1, 0);
	jointList[6].constrainX(-PI/2, 0);
	jointList[6].constrainY(0, 0);
	jointList[6].constrainZ(-PI/16, PI/16);
	bodyPart upperArmR = new bodyPart(39, 133, 39);
	upperArmR.alignTo(trunk, 1, -2, 0);
	partList[8] = upperArmR;
	jointList[7] = new joint(upperArmR, trunk);
	jointList[7].alignTo(trunk, 1, -1, 0);
	jointList[7].translate(19.5, 22, 0);
	jointList[7].constrainX(-PI/2, PI/2);
	jointList[7].constrainY(-PI/4, PI/4);
	jointList[7].constrainZ(0, PI/2);
	bodyPart upperArmL = new bodyPart(39, 133, 39);
	upperArmL.alignTo(trunk, -1, -2, 0);
	partList[9] = upperArmL;
	jointList[8] = new joint(upperArmL, trunk);
	jointList[8].alignTo(trunk, -1, -1, 0);
	jointList[8].translate(-19.5, 22, 0);
	jointList[8].constrainX(-PI/2, PI/2);
	jointList[8].constrainY(-PI/4, PI/4);
	jointList[8].constrainZ(-PI/2, 0);
	bodyPart lowerArmR = new bodyPart(39, 100, 39);
	lowerArmR.alignTo(upperArmR, 0, 1, 0);
	partList[10] = lowerArmR;
	jointList[9] = new joint(lowerArmR, upperArmR);
	jointList[9].alignTo(upperArmR, 0, 1, 0);
	jointList[9].constrainX(-PI/2, 0);
	jointList[9].constrainY(-PI/4, PI/4);
	jointList[9].constrainZ(-PI/8, PI/8);
	bodyPart lowerArmL = new bodyPart(39, 100, 39);
	lowerArmL.alignTo(upperArmL, 0, 1, 0);
	partList[11] = lowerArmL;
	jointList[10] = new joint(lowerArmL, upperArmL);
	jointList[10].alignTo(upperArmL, 0, 1, 0);
	jointList[10].constrainX(-PI/2, 0);
	jointList[10].constrainY(-PI/4, PI/4);
	jointList[10].constrainZ(-PI/8, PI/8);
	bodyPart footR = new bodyPart(39, 30, 85);
	footR.alignTo(lowerLegR, 0, 1, -2);
	partList[12] = footR;
	jointList[11] = new joint(footR, lowerLegR);
	jointList[11].alignTo(lowerLegR, 0, 1, 0);
	jointList[11].constrainX(-PI/6, PI/4);
	jointList[11].constrainY(-PI/8, PI/8);
	jointList[11].constrainZ(-PI/8, PI/8);
	bodyPart footL = new bodyPart(39, 30, 85);
	footL.alignTo(lowerLegL, 0, 1, -2);
	partList[13] = footL;
	jointList[12] = new joint(footL, lowerLegL);
	jointList[12].alignTo(lowerLegL, 0, 1, 0);
	jointList[12].constrainX(-PI/4, PI/5);
	jointList[12].constrainY(-PI/4, PI/4);
	jointList[12].constrainZ(-PI/4, PI/4);
	bodyPart handR = new bodyPart(20, 65, 44);
	handR.alignTo(lowerArmR, 0, 1, 0);
	partList[14] = handR;
	jointList[13] = new joint(handR, lowerArmR);
	jointList[13].alignTo(lowerArmR, 0, 1, 0);
	jointList[13].constrainX(-PI/6, PI/4);
	jointList[13].constrainY(-PI/4, PI/4);
	jointList[13].constrainZ(-PI/4, PI/4);
	bodyPart handL = new bodyPart(20, 65, 44);
	handL.alignTo(lowerArmL, 0, 1, 0);
	partList[15] = handL;
	jointList[14] = new joint(handL, lowerArmL);
	jointList[14].alignTo(lowerArmL, 0, 1, 0);
	jointList[14].constrainX(-PI/6, PI/4);
	jointList[14].constrainY(-PI/4, PI/4);
	jointList[14].constrainZ(-PI/4, PI/4);
}
void draw(){
	background(0);
	lights();
	camera();
	stroke(255);
	noFill();
	rect(1, 1, width-2, height-2);
	pushMatrix();
	translate(0, 0, -depth);
	rect(1, 1, width-2, height-2);
	popMatrix();
	line(1, 1, 0, 1, 1, -depth);
	line(width-2, 1, 0, width-2, 1, -depth);
	line(1, height-2, 0, 1, height-2, -depth);
	line(width-2, height-2, 0, width-2, height-2, -depth);
	for(int q=0;q<iterationsPerFrame;q++){
		if(mousePressed && partGriped!=null){
			PVector mouseLocation = new PVector(mouseX, mouseY, 0);
			mouseLocation = PVector.add(cameraLocation, PVector.mult(PVector.sub(mouseLocation, cameraLocation),
																															 (-gripDepth+cameraLocation.z)/cameraLocation.z));
			// stroke(128, 0, 0);
			// line(mouseX, mouseY, 0, mouseLocation.x, mouseLocation.y, mouseLocation.z);
			PVector mouseVelocity = PVector.sub(mouseLocation, new PVector(pmouseX, pmouseY, gripDepth));
			PVector gripPointPrime = partGriped.orient.toWorld(gripPoint);
			Pvector gripForce = PVector.mult(PVector.sub(mouseLocation, gripPointPrime), gripSpringRate);
			gripForce.sub(PVector.mult(PVector.sub(partGriped.velocityAtPoint(gripPointPrime), mouseVelocity), gripDamping));
			partGriped.applyForce(gripForce, gripPointPrime);
		}
		for(int i=0;i<partList.length;i++){
			partList[i].update();
			for(int j=0;j<partList.length;j++){
				if(i!=j && partList[i].isAttached(partList[j])==false){
					if(partList[i].testAABBbody(partList[j])){
						for(int k=0;k<partList[i].pointField.length;k++){
							PVector interaction = partList[j].forceField(partList[i].pointField[k],
																													 partList[i].velocityAtPoint(partList[i].pointField[k]));
							partList[i].applyForce(interaction, partList[i].pointField[k]);
							interaction.mult(-1);
							partList[j].applyForce(interaction, partList[i].pointField[k]);
						}
					}
				}
			}
			for(int k=0;k<partList[i].pointField.length;k++){
				PVector velocityAtSpring = partList[i].velocityAtPoint(partList[i].pointField[k]);
				partList[i].applyForce(wallForceField(partList[i].pointField[k], velocityAtSpring), partList[i].pointField[k]);
			}
		}
		for(int i=0;i<jointList.length;i++){
			jointList[i].update();
		}
	}
	for(int i=0;i<partList.length;i++){
		partList[i].render();
	}
}
bodyPart partGriped;
float gripDepth = -300;
PVector gripPoint;
void mousePressed(){
	partGriped = null;
	for(int i=0;i<depth;i++){
		boolean loopBroken = false;
		PVector mouseLocation = new PVector(mouseX, mouseY);
		mouseLocation = PVector.add(cameraLocation, PVector.mult(PVector.sub(mouseLocation, cameraLocation),
																														 (i+cameraLocation.z)/cameraLocation.z));
		for(int j=0;j<partList.length;j++){
			if(partList[j].pointIsInside(mouseLocation)){
				partGriped = partList[j];
				gripDepth = -i;
				gripPoint = partGriped.orient.toOrientation(mouseLocation);
				loopBroken = true;
			}
		}
		if(loopBroken){break;}
	}
}
class Orientation{
	PVector location;
	PVector unitX;
	PVector unitY;
	PVector unitZ;
	Orientation(float x, float y, float z){
		location = new PVector(x, y, z);
		unitX = new PVector(1, 0, 0);
		unitY = new PVector(0, 1, 0);
		unitZ = new PVector(0, 0, 1);
	}
	PVector rotateVector(PVector toBeRotated, PVector axisOfRotation, float angle){
		PVector unitAxis = axisOfRotation.get();
		unitAxis.normalize();
		PVector componentParallel = PVector.mult(unitAxis, unitAxis.dot(toBeRotated));
		PVector componentPerpendicular = PVector.sub(toBeRotated, componentParallel);
		PVector unitPerpendicular = componentPerpendicular.get();
		unitPerpendicular.normalize();
		unitCrossproduct = unitAxis.cross(unitPerpendicular);
		float hypotenuse = componentPerpendicular.mag();
		PVector newPerpendicular = PVector.mult(unitPerpendicular, hypotenuse*cos(angle));
		PVector newCrossComponent = PVector.mult(unitCrossproduct, hypotenuse*sin(angle));
		PVector rotatedVector = PVector.add(componentParallel, PVector.add(newPerpendicular, newCrossComponent));
		return rotatedVector;
	}
	void rotate(PVector rotationVector){
		float angle = rotationVector.mag();
		unitX = rotateVector(unitX, rotationVector, angle);
		unitX.normalize();
		unitY = rotateVector(unitY, rotationVector, angle);
		unitY.normalize();
		unitZ = rotateVector(unitZ, rotationVector, angle);
		unitZ.normalize();
	}
	PVector rotateToOrientation(PVector fromWorld){
		float componentX = unitX.dot(fromWorld);
		float componentY = unitY.dot(fromWorld);
		float componentZ = unitZ.dot(fromWorld);
		return new PVector(componentX, componentY, componentZ);
	}
	PVector rotateToWorld(PVector fromOrientation){
		PVector componentX = PVector.mult(unitX, fromOrientation.x);
		PVector componentY = PVector.mult(unitY, fromOrientation.y);
		PVector componentZ = PVector.mult(unitZ, fromOrientation.z);
		return PVector.add(componentX, PVector.add(componentY, componentZ));
	}
	PVector toOrientation(PVector fromWorld){
		PVector nearLocation = PVector.sub(fromWorld.get(), location);
		return rotateToOrientation(nearLocation);
	}
	PVector toWorld(PVector fromOrientation){
		PVector nearLocation = rotateToWorld(fromOrientation);
		return PVector.add(nearLocation, location);
	}
	void render(){
		float lineLength = 32;
		PVector origin = new PVector(0, 0, 0);
		PVector redLine = new PVector(lineLength, 0, 0);
		PVector greenLine = new PVector(0, lineLength, 0);
		PVector blueLine = new PVector(0, 0, lineLength);
		origin = toWorld(origin);
		redLine = toWorld(redLine);
		greenLine = toWorld(greenLine);
		blueLine = toWorld(blueLine);
		stroke(255, 0, 0);
		line(origin.x, origin.y, origin.z, redLine.x, redLine.y, redLine.z);
		stroke(0, 255, 0);
		line(origin.x, origin.y, origin.z, greenLine.x, greenLine.y, greenLine.z);
		stroke(0, 0, 255);
		line(origin.x, origin.y, origin.z, blueLine.x, blueLine.y, blueLine.z);
	}
}
class bodyPart{
	Orientation orient;
	PVector size;
	float mass;
	PVector momentOfInertia;
	PVector forceSum;
	PVector velocity;
	PVector torqueSum;
	PVector angularVelocity;
	PVector boundingBoxMin;
	PVector boundingBoxMax;
	PVector[] pointField;
	bodyPart[] attached;
	bodyPart(float w, float h, float d){
		orient = new Orientation(width/2, height/2, -depth/2);
		size = new PVector(w, h, d);
		mass = size.x*size.y*size.z;
		momentOfInertia = new PVector(mass/12*(sq(size.y)+sq(size.z)),
																	mass/12*(sq(size.z)+sq(size.x)),
																	mass/12*(sq(size.x)+sq(size.y)));
		forceSum = new PVector();
		velocity = new PVector(random(-initialRandomVelocity, initialRandomVelocity),
													 random(-initialRandomVelocity, initialRandomVelocity),
													 random(-initialRandomVelocity, initialRandomVelocity));
		torqueSum = new PVector();
		angularVelocity = new PVector();
		boundingBoxMin = new PVector();
		boundingBoxMax = new PVector();
		pointField = new PVector[0];
		attached = new bodyPart[0];
	}
	void update(){
		velocity.add(PVector.div(forceSum, mass));
		forceSum.set(0, mass*gravity, 0);
		orient.location.add(velocity);
		angularVelocity.add(orient.rotateToWorld(PVector.div(orient.rotateToOrientation(torqueSum), momentOfInertia)));
		torqueSum.set(0, 0, 0);
		orient.rotate(angularVelocity);
		boundingBoxMin.set(2000000000, 2000000000, 2000000000);
		boundingBoxMax.set(-2000000000, -2000000000, -2000000000);
		for(int i=-1;i<=1;i+=2){
			for(int j=-1;j<=1;j+=2){
				for(int k=-1;k<=1;k+=2){
					PVector corner = new PVector(i*size.x/2, j*size.y/2, k*size.z/2);
					corner = orient.toWorld(corner);
					if(boundingBoxMin.x>corner.x){boundingBoxMin.x = corner.x;}
					if(boundingBoxMin.y>corner.y){boundingBoxMin.y = corner.y;}
					if(boundingBoxMin.z>corner.z){boundingBoxMin.z = corner.z;}
					if(boundingBoxMax.x<corner.x){boundingBoxMax.x = corner.x;}
					if(boundingBoxMax.y<corner.y){boundingBoxMax.y = corner.y;}
					if(boundingBoxMax.z<corner.z){boundingBoxMax.z = corner.z;}
				}
			}
		}
		pointField = springPoints();
	}
	void applyForce(PVector force, PVector pointOfApplication){
		forceSum.add(force);
		torqueSum.add(PVector.sub(pointOfApplication, orient.location).cross(force));
	}
	PVector velocityAtPoint(PVector point){
		PVector relativeToCenter = PVector.sub(point, orient.location);
		PVector rotationalTranslation = angularVelocity.cross(relativeToCenter);
		return PVector.add(velocity, rotationalTranslation);
	}
	boolean pointIsInside(PVector point){
		boolean value = false;
		if(testAABBvector(point)){
			PVector toOrient = orient.toOrientation(point);
			value = toOrient.x<size.x/2 && toOrient.x>-size.x/2 &&
				      toOrient.y<size.y/2 && toOrient.y>-size.y/2 &&
				      toOrient.z<size.z/2 && toOrient.z>-size.z/2;
		}
		return value;
	}
	void render(){
		fill(255);
		noStroke();
		pushMatrix();
		applyMatrix(orient.unitX.x, orient.unitY.x, orient.unitZ.x, orient.location.x,
								orient.unitX.y, orient.unitY.y, orient.unitZ.y, orient.location.y,
								orient.unitX.z, orient.unitY.z, orient.unitZ.z, orient.location.z,
								0.0, 0.0, 0.0, 1.0);
		box(size.x, size.y, size.z);
		popMatrix();
		noFill();
		stroke(0, 0, 255);
		if(showBoundingBoxes){
			PVector boundingBoxLocation = PVector.div(PVector.add(boundingBoxMax, boundingBoxMin), 2);
			PVector boundingBoxSize = PVector.sub(boundingBoxMax, boundingBoxMin);
			pushMatrix();
			translate(boundingBoxLocation.x, boundingBoxLocation.y, boundingBoxLocation.z);
			box(boundingBoxSize.x, boundingBoxSize.y, boundingBoxSize.z);
			popMatrix();
		}
	}
	boolean testAABBbody(bodyPart testBody){
		return ((boundingBoxMin.x<testBody.boundingBoxMax.x && boundingBoxMax.x>testBody.boundingBoxMin.x) &&
						(boundingBoxMin.y<testBody.boundingBoxMax.y && boundingBoxMax.y>testBody.boundingBoxMin.y) &&
						(boundingBoxMin.z<testBody.boundingBoxMax.z && boundingBoxMax.z>testBody.boundingBoxMin.z));
	}
	boolean testAABBvector(PVector testPoint){
		return ((boundingBoxMin.x<testPoint.x && boundingBoxMax.x>testPoint.x) &&
						(boundingBoxMin.y<testPoint.y && boundingBoxMax.y>testPoint.y) &&
						(boundingBoxMin.z<testPoint.z && boundingBoxMax.z>testPoint.z));
	}
	PVector[] springPoints(){
		int divisionsX = round(size.x/springSpacing);
		if(divisionsX%2==1){divisionsX += 1;}
		int divisionsY = round(size.y/springSpacing);
		if(divisionsY%2==1){divisionsY += 1;}
		int divisionsZ = round(size.z/springSpacing);
		if(divisionsY%2==1){divisionsY += 1;}
		int pointCount = 0;
		for(int m=-divisionsX/2;m<=divisionsX/2;m++){
			for(int n=-divisionsY/2;n<=divisionsY/2;n++){
				for(int o=-divisionsZ/2;o<=divisionsZ/2;o++){
					if(m==-divisionsX/2 || m==divisionsX/2 ||
						 n==-divisionsY/2 || n==divisionsY/2 ||
						 o==-divisionsZ/2 || o==divisionsZ/2){
						pointCount++;
					}
				}
			}
		}
		PVector[] points = new PVector[pointCount];
		pointCount = 0;
		for(int m=-divisionsX/2;m<=divisionsX/2;m++){
			for(int n=-divisionsY/2;n<=divisionsY/2;n++){
				for(int o=-divisionsZ/2;o<=divisionsZ/2;o++){
					if(m==-divisionsX/2 || m==divisionsX/2
						 || n==-divisionsY/2 || n==divisionsY/2
						 || o==-divisionsZ/2 || o==divisionsZ/2){
						points[pointCount] = new PVector(m*size.x/divisionsX,
																						 n*size.y/divisionsY,
																						 o*size.z/divisionsZ);
						points[pointCount] = orient.toWorld(points[pointCount]);
						pointCount++;
					}
				}
			}
		}
		return points;
	}
	PVector forceField(PVector location, PVector velocity){
		PVector force = new PVector();
		PVector toOrient = orient.toOrientation(location);
		if(toOrient.x<size.x/2 && toOrient.x>-size.x/2 &&
			 toOrient.y<size.y/2 && toOrient.y>-size.y/2 &&
			 toOrient.z<size.z/2 && toOrient.z>-size.z/2){
			float[] listOfForces = new float[6];
			listOfForces[0] = (size.x/2-toOrient.x)*springRate;
			listOfForces[1] = -(toOrient.x-(-size.x/2))*springRate;
			listOfForces[2] = (size.y/2-toOrient.y)*springRate;
			listOfForces[3] = -(toOrient.y-(-size.y/2))*springRate;
			listOfForces[4] = (size.z/2-toOrient.z)*springRate;
			listOfForces[5] = -(toOrient.z-(-size.z/2))*springRate;
			float minimumForce = 2000000000;
			int minimumIndex = 0;
			for(int i=0;i<6;i++){
				if(abs(listOfForces[i])<minimumForce){minimumForce = abs(listOfForces[i]); minimumIndex = i;}
			}
			PVector forceAtOrient = new PVector();
			if(minimumIndex<2){
				forceAtOrient.x = listOfForces[minimumIndex];
			}else if(minimumIndex<4){
				forceAtOrient.y = listOfForces[minimumIndex];
			}else{
				forceAtOrient.z = listOfForces[minimumIndex];
			}
			force.add(orient.rotateToWorld(forceAtOrient));
			PVector relativeVelocity = PVector.sub(velocityAtPoint(location), velocity);
			force.add(PVector.mult(relativeVelocity, damping));
	  }
		return force;
	}
	void alignTo(bodyPart base, int x, int y, int z){
		if(x==-1){
			orient.location.x = base.orient.location.x-base.size.x/2-size.x/2;
		}else if(x==0){
			orient.location.x = base.orient.location.x;
		}else if(x==1){
			orient.location.x = base.orient.location.x+base.size.x/2+size.x/2;
		}
		if(y==-2){
			orient.location.y = base.orient.location.y-base.size.y/2+size.y/2;
		}else if(y==-1){
			orient.location.y = base.orient.location.y-base.size.y/2-size.y/2;
		}else if(y==0){
			orient.location.y = base.orient.location.y;
		}else if(y==1){
			orient.location.y = base.orient.location.y+base.size.y/2+size.y/2;
		}
		if(z==-2){
			orient.location.z = base.orient.location.z-base.size.z/2+size.z/2;
		}else if(z==-1){
			orient.location.z = base.orient.location.z-base.size.z/2-size.z/2;
		}else if(z==0){
			orient.location.z = base.orient.location.z;
		}else if(z==1){
			orient.location.z = base.orient.location.z+base.size.z/2+size.z/2;
		}
	}
	boolean isAttached(bodyPart testMe){
		boolean returnValue = false;
		for(int i=0;i<attached.length;i++){
			if(attached[i]==testMe){returnValue = true; break;}
		}
		return returnValue;
	}
}
class joint{
	bodyPart partA;
	bodyPart partB;
	PVector pointOnA;
	PVector pointOnB;
	hemisphere[] constraints;
	float thisJointSpringRate;
	float thisJointDamping;
	joint(bodyPart a, bodyPart b){
		partA = a;
		partB = b;
		PVector initialLocation = PVector.div(PVector.add(partA.orient.location, partA.orient.location), 2);
		pointOnA = partA.orient.toOrientation(initialLocation);
		pointOnB = partB.orient.toOrientation(initialLocation);
		partA.attached = append(partA.attached, partB);
		partB.attached = append(partB.attached, partA);
		constraints = new hemishpere[0];
	  thisJointSpringRate = jointSpringRate * min(partA.mass, partB.mass);
	  thisJointDamping = jointDamping * min(partA.mass, partB.mass);
	}
	void alignTo(bodyPart base, int x, int y, int z){
		PVector newLocation = new PVector();
		if(base==partA){
	  	newLocation = partA.orient.toWorld(pointOnA);
		}else if(base==partB){
		  newLocation = partB.orient.toWorld(pointOnB);
		}
		if(x==-1){
			newLocation.x = base.orient.location.x-base.size.x/2;
		}else if(x==0){
			newLocation.x = base.orient.location.x;
		}else if(x==1){
			newLocation.x = base.orient.location.x+base.size.x/2;
		}
		if(y==-1){
			newLocation.y = base.orient.location.y-base.size.y/2;
		}else if(y==0){
			newLocation.y = base.orient.location.y;
		}else if(y==1){
			newLocation.y = base.orient.location.y+base.size.y/2;
		}
		if(z==-1){
			newLocation.z = base.orient.location.z-base.size.z/2;
		}else if(z==0){
			newLocation.z = base.orient.location.z;
		}else if(z==1){
			newLocation.z = base.orient.location.z+base.size.z/2;
		}
		pointOnA = partA.orient.toOrientation(newLocation);
		pointOnB = partB.orient.toOrientation(newLocation);
	}
	void translate(int x, int y, int z){
		PVector newLocation = partA.orient.toWorld(pointOnA);
		newLocation.add(new PVector(x, y, z));
		pointOnA = partA.orient.toOrientation(newLocation);
		pointOnB = partB.orient.toOrientation(newLocation);
	}
	void constrainYtoX(float min, float max){
	  constraints = append(constraints, new hemisphere(partA, partB, 0, sin(max), -cos(max), 0, 1, 0));
	  constraints = append(constraints, new hemisphere(partA, partB, 0, sin(-min), cos(-min), 0, 1, 0));
	}
	void constrainZtoX(float min, float max){
	  constraints = append(constraints, new hemisphere(partA, partB, 0, cos(max), sin(max), 0, 0, 1));
	  constraints = append(constraints, new hemisphere(partA, partB, 0, -cos(-min), sin(-min), 0, 0, 1));
	}
	void constrainZtoY(float min, float max){
	  constraints = append(constraints, new hemisphere(partA, partB, -cos(max), 0, sin(max), 0, 0, 1));
	  constraints = append(constraints, new hemisphere(partA, partB, cos(-min), 0, sin(-min), 0, 0, 1));
	}
	void constrainXtoY(float min, float max){
	  constraints = append(constraints, new hemisphere(partA, partB, sin(max), 0, cos(max), 1, 0, 0));
	  constraints = append(constraints, new hemisphere(partA, partB, sin(-min), 0, -cos(-min), 1, 0, 0));
	}
	void constrainXtoZ(float min, float max){
	  constraints = append(constraints, new hemisphere(partA, partB, sin(max), -cos(max), 0, 1, 0, 0));
	  constraints = append(constraints, new hemisphere(partA, partB, sin(-min), cos(-min), 0, 1, 0, 0));
	}
	void constrainYtoZ(float min, float max){
	  constraints = append(constraints, new hemisphere(partA, partB, cos(max), sin(max), 0, 0, 1, 0));
	  constraints = append(constraints, new hemisphere(partA, partB, -cos(-min), sin(-min), 0, 0, 1, 0));
	}
	void constrainX(float min, float max){
		constrainYtoX(min, max);
		constrainZtoX(min, max);
	}
	void constrainY(float min, float max){
		constrainZtoY(min, max);
		constrainXtoY(min, max);
	}
	void constrainZ(float min, float max){
		constrainXtoZ(min, max);
		constrainYtoZ(min, max);
	}
	void constrainFully(){
		constrainX(0, 0);
		constrainY(0, 0);
		constrainZ(0, 0);
	}
	void update(){
		PVector locationA = partA.orient.toWorld(pointOnA);
		PVector locationB = partB.orient.toWorld(pointOnB);
		PVector velocityA = partA.velocityAtPoint(locationA);
		PVector velocityB = partB.velocityAtPoint(locationB);
		PVector relativeLocation = PVector.sub(locationA, locationB);
		PVector restoringForce = PVector.mult(relativeLocation, thisJointSpringRate);
		relativeLocation.normalize();
		relativeVelocity = PVector.sub(velocityA, velocityB);
		PVector normalVelocity = PVector.mult(relativeLocation, relativeLocation.dot(relativeVelocity));
		restoringForce.add(PVector.mult(normalVelocity, thisJointDamping));
		partB.applyForce(restoringForce, locationB);
		restoringForce.mult(-1);
		partA.applyForce(restoringForce, locationA);
		for(int i=0;i<constraints.length;i++){
			constraints[i].update();
		}
	}
}
class hemisphere{// taken from previous sketch "Biomechanics"
  bodyPart partA;
  bodyPart partB;
  PVector vectorA;
  PVector vectorB;
	float thisJointAngularSpringRate;
	float thisJointAngularDamping;
  hemisphere(bodyPart a, bodyPart b,
							float x1, float y1, float z1,
							float x2, float y2, float z2){
    partA = a;
    partB = b;
    vectorA = new PVector(x1, y1, z1);
    vectorA.normalize();
    vectorB = new PVector(x2, y2, z2);
    vectorB.normalize();
	  thisJointAngularSpringRate = jointAngularSpringRate * min(
			min(partA.momentOfInertia.x, partA.momentOfInertia.y, partA.momentOfInertia.z),
			min(partB.momentOfInertia.x, partB.momentOfInertia.y, partB.momentOfInertia.z));
	  thisJointAngularDamping = jointAngularDamping * min(
			min(partA.momentOfInertia.x, partA.momentOfInertia.y, partA.momentOfInertia.z),
			min(partB.momentOfInertia.x, partB.momentOfInertia.y, partB.momentOfInertia.z));
  }
  void update(){
    PVector directionA = partA.orient.rotateToWorld(vectorA);
    PVector directionB = partB.orient.rotateToWorld(vectorB);
    float angle = PVector.angleBetween(directionA, directionB);
    if(angle>PI/2){
      PVector crossProduct = directionA.cross(directionB);
      crossProduct.normalize();
      PVector deltaAngularVelocity = PVector.sub(partB.angularVelocity, partA.angularVelocity);
      float dampingTorque = crossProduct.dot(deltaAngularVelocity)*thisJointAngularDamping;
			PVector torque = PVector.mult(crossProduct, (angle-PI/2)*thisJointAngularSpringRate + dampingTorque);
      partA.torqueSum.add(torque);
      partB.torqueSum.sub(torque);
    }
  }
}
PVector wallForceField(PVector location, PVector velocity){
	PVector force = new PVector();
	if(location.x>width){
		force.x -= (location.x-width)*wallSpringRate;
		force.sub(PVector.mult(velocity, wallDamping));
	}
	if(location.y>height){
		force.y -= (location.y-height)*wallSpringRate;
		force.sub(PVector.mult(velocity, wallDamping));
	}
	if(location.z>0){
		force.z -= location.z*wallSpringRate;
		force.sub(PVector.mult(velocity, wallDamping));
	}
	if(location.x<0){
		force.x += -location.x*wallSpringRate;
		force.sub(PVector.mult(velocity, wallDamping));
	}
	if(location.y<0){
		force.y += -location.y*wallSpringRate;
		force.sub(PVector.mult(velocity, wallDamping));
	}
	if(location.z<-depth){
		force.z += -(location.z-(-depth))*wallSpringRate;
		force.sub(PVector.mult(velocity, wallDamping));
	}
	return force;
}