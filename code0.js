gdjs.test_32sceneCode = {};
gdjs.test_32sceneCode.localVariables = [];
gdjs.test_32sceneCode.idToCallbackMap = new Map();
gdjs.test_32sceneCode.GDground_9595TileObjects1= [];
gdjs.test_32sceneCode.GDground_9595TileObjects2= [];
gdjs.test_32sceneCode.GDground_9595TileObjects3= [];
gdjs.test_32sceneCode.GDNewSpriteObjects1= [];
gdjs.test_32sceneCode.GDNewSpriteObjects2= [];
gdjs.test_32sceneCode.GDNewSpriteObjects3= [];
gdjs.test_32sceneCode.GDPlayer2Objects1= [];
gdjs.test_32sceneCode.GDPlayer2Objects2= [];
gdjs.test_32sceneCode.GDPlayer2Objects3= [];
gdjs.test_32sceneCode.GDFoxObjects1= [];
gdjs.test_32sceneCode.GDFoxObjects2= [];
gdjs.test_32sceneCode.GDFoxObjects3= [];
gdjs.test_32sceneCode.GDCarrotObjects1= [];
gdjs.test_32sceneCode.GDCarrotObjects2= [];
gdjs.test_32sceneCode.GDCarrotObjects3= [];
gdjs.test_32sceneCode.GDleft_9595markerObjects1= [];
gdjs.test_32sceneCode.GDleft_9595markerObjects2= [];
gdjs.test_32sceneCode.GDleft_9595markerObjects3= [];
gdjs.test_32sceneCode.GDright_9595markerObjects1= [];
gdjs.test_32sceneCode.GDright_9595markerObjects2= [];
gdjs.test_32sceneCode.GDright_9595markerObjects3= [];
gdjs.test_32sceneCode.GDHunger_9595meaterObjects1= [];
gdjs.test_32sceneCode.GDHunger_9595meaterObjects2= [];
gdjs.test_32sceneCode.GDHunger_9595meaterObjects3= [];
gdjs.test_32sceneCode.GDConfettiObjects1= [];
gdjs.test_32sceneCode.GDConfettiObjects2= [];
gdjs.test_32sceneCode.GDConfettiObjects3= [];
gdjs.test_32sceneCode.GDNewTiledSpriteObjects1= [];
gdjs.test_32sceneCode.GDNewTiledSpriteObjects2= [];
gdjs.test_32sceneCode.GDNewTiledSpriteObjects3= [];
gdjs.test_32sceneCode.GDHitImpactObjects1= [];
gdjs.test_32sceneCode.GDHitImpactObjects2= [];
gdjs.test_32sceneCode.GDHitImpactObjects3= [];
gdjs.test_32sceneCode.GDspikesObjects1= [];
gdjs.test_32sceneCode.GDspikesObjects2= [];
gdjs.test_32sceneCode.GDspikesObjects3= [];
gdjs.test_32sceneCode.GDdevilObjects1= [];
gdjs.test_32sceneCode.GDdevilObjects2= [];
gdjs.test_32sceneCode.GDdevilObjects3= [];
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects1= [];
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects2= [];
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects3= [];
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1= [];
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects2= [];
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects3= [];
gdjs.test_32sceneCode.GDportal_9595closedObjects1= [];
gdjs.test_32sceneCode.GDportal_9595closedObjects2= [];
gdjs.test_32sceneCode.GDportal_9595closedObjects3= [];
gdjs.test_32sceneCode.GDportal_9595openObjects1= [];
gdjs.test_32sceneCode.GDportal_9595openObjects2= [];
gdjs.test_32sceneCode.GDportal_9595openObjects3= [];


gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDCarrotObjects1Objects = Hashtable.newFrom({"Carrot": gdjs.test_32sceneCode.GDCarrotObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects2Objects = Hashtable.newFrom({"Fox": gdjs.test_32sceneCode.GDFoxObjects2});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDright_95959595markerObjects2Objects = Hashtable.newFrom({"right_marker": gdjs.test_32sceneCode.GDright_9595markerObjects2});
gdjs.test_32sceneCode.eventsList0 = function(runtimeScene) {

{

/* Reuse gdjs.test_32sceneCode.GDFoxObjects2 */
gdjs.copyArray(runtimeScene.getObjects("right_marker"), gdjs.test_32sceneCode.GDright_9595markerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects2Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDright_95959595markerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDFoxObjects2 */
{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects2.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects2[i].returnVariable(gdjs.test_32sceneCode.GDFoxObjects2[i].getVariables().getFromIndex(0)).setString("left");
}
}
{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects2.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects2[i].getBehavior("Flippable").flipX(false);
}
}
}

}


};gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects1Objects = Hashtable.newFrom({"Fox": gdjs.test_32sceneCode.GDFoxObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDleft_95959595markerObjects1Objects = Hashtable.newFrom({"left_marker": gdjs.test_32sceneCode.GDleft_9595markerObjects1});
gdjs.test_32sceneCode.eventsList1 = function(runtimeScene) {

{

/* Reuse gdjs.test_32sceneCode.GDFoxObjects1 */
gdjs.copyArray(runtimeScene.getObjects("left_marker"), gdjs.test_32sceneCode.GDleft_9595markerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDleft_95959595markerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDFoxObjects1 */
{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects1[i].returnVariable(gdjs.test_32sceneCode.GDFoxObjects1[i].getVariables().getFromIndex(0)).setString("right");
}
}
{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects1[i].getBehavior("Flippable").flipX(true);
}
}
}

}


};gdjs.test_32sceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Fox"), gdjs.test_32sceneCode.GDFoxObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDFoxObjects2.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDFoxObjects2[i].getVariableString(gdjs.test_32sceneCode.GDFoxObjects2[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDFoxObjects2[k] = gdjs.test_32sceneCode.GDFoxObjects2[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDFoxObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDFoxObjects2 */
{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects2.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects2[i].getBehavior("PlatformerObject").simulateRightKey();
}
}

{ //Subevents
gdjs.test_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fox"), gdjs.test_32sceneCode.GDFoxObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDFoxObjects1.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDFoxObjects1[i].getVariableString(gdjs.test_32sceneCode.GDFoxObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDFoxObjects1[k] = gdjs.test_32sceneCode.GDFoxObjects1[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDFoxObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDFoxObjects1 */
{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects1[i].getBehavior("PlatformerObject").simulateLeftKey();
}
}

{ //Subevents
gdjs.test_32sceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects1Objects = Hashtable.newFrom({"Fox": gdjs.test_32sceneCode.GDFoxObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDConfettiObjects1Objects = Hashtable.newFrom({"Confetti": gdjs.test_32sceneCode.GDConfettiObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects2Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects2});
gdjs.test_32sceneCode.asyncCallback11198460 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.test_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects2Objects, -100, 0, "");
}
gdjs.test_32sceneCode.localVariables.length = 0;
}
gdjs.test_32sceneCode.idToCallbackMap.set(11198460, gdjs.test_32sceneCode.asyncCallback11198460);
gdjs.test_32sceneCode.eventsList3 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.test_32sceneCode.localVariables);
for (const obj of gdjs.test_32sceneCode.GDPlayer2Objects1) asyncObjectsList.addObject("Player2", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.test_32sceneCode.asyncCallback11198460(runtimeScene, asyncObjectsList)), 11198460, asyncObjectsList);
}
}

}


};gdjs.test_32sceneCode.eventsList4 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Fox"), gdjs.test_32sceneCode.GDFoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDPlayer2Objects1.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDPlayer2Objects1[i].getBehavior("PlatformerObject").isOnFloor() ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDPlayer2Objects1[k] = gdjs.test_32sceneCode.GDPlayer2Objects1[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDPlayer2Objects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDPlayer2Objects1 */
gdjs.test_32sceneCode.GDConfettiObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDConfettiObjects1Objects, (( gdjs.test_32sceneCode.GDPlayer2Objects1.length === 0 ) ? 0 :gdjs.test_32sceneCode.GDPlayer2Objects1[0].getCenterXInScene()), (( gdjs.test_32sceneCode.GDPlayer2Objects1.length === 0 ) ? 0 :gdjs.test_32sceneCode.GDPlayer2Objects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.test_32sceneCode.GDPlayer2Objects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDPlayer2Objects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.test_32sceneCode.eventsList3(runtimeScene);} //End of subevents
}

}


};gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects1Objects = Hashtable.newFrom({"Fox": gdjs.test_32sceneCode.GDFoxObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDHitImpactObjects1Objects = Hashtable.newFrom({"HitImpact": gdjs.test_32sceneCode.GDHitImpactObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDspikesObjects1Objects = Hashtable.newFrom({"spikes": gdjs.test_32sceneCode.GDspikesObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDConfettiObjects1Objects = Hashtable.newFrom({"Confetti": gdjs.test_32sceneCode.GDConfettiObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects2Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects2});
gdjs.test_32sceneCode.asyncCallback9712676 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.test_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects2);

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects2Objects, -100, 0, "");
}
gdjs.test_32sceneCode.localVariables.length = 0;
}
gdjs.test_32sceneCode.idToCallbackMap.set(9712676, gdjs.test_32sceneCode.asyncCallback9712676);
gdjs.test_32sceneCode.eventsList5 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.test_32sceneCode.localVariables);
for (const obj of gdjs.test_32sceneCode.GDPlayer2Objects1) asyncObjectsList.addObject("Player2", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.test_32sceneCode.asyncCallback9712676(runtimeScene, asyncObjectsList)), 9712676, asyncObjectsList);
}
}

}


};gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDdevilObjects1Objects = Hashtable.newFrom({"devil": gdjs.test_32sceneCode.GDdevilObjects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDDevil_95959595left_95959595marker2Objects1Objects = Hashtable.newFrom({"Devil_left_marker2": gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects = Hashtable.newFrom({"Player2": gdjs.test_32sceneCode.GDPlayer2Objects1});
gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDportal_95959595closedObjects1Objects = Hashtable.newFrom({"portal_closed": gdjs.test_32sceneCode.GDportal_9595closedObjects1});
gdjs.test_32sceneCode.eventsList6 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("left_marker"), gdjs.test_32sceneCode.GDleft_9595markerObjects1);
gdjs.copyArray(runtimeScene.getObjects("right_marker"), gdjs.test_32sceneCode.GDright_9595markerObjects1);
{for(var i = 0, len = gdjs.test_32sceneCode.GDleft_9595markerObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDleft_9595markerObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.test_32sceneCode.GDright_9595markerObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDright_9595markerObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Carrot"), gdjs.test_32sceneCode.GDCarrotObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDCarrotObjects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDCarrotObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Hunger_meater"), gdjs.test_32sceneCode.GDHunger_9595meaterObjects1);
{for(var i = 0, len = gdjs.test_32sceneCode.GDCarrotObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDCarrotObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Menu and Item Jingles Sampe 2/Menu2A.wav", false, 100, 1);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
{for(var i = 0, len = gdjs.test_32sceneCode.GDHunger_9595meaterObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDHunger_9595meaterObjects1[i].getBehavior("Text").setText("I have eaten " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}
}

}


{


gdjs.test_32sceneCode.eventsList2(runtimeScene);
}


{


gdjs.test_32sceneCode.eventsList4(runtimeScene);
}


{

gdjs.copyArray(runtimeScene.getObjects("Fox"), gdjs.test_32sceneCode.GDFoxObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDFoxObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDPlayer2Objects1.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDPlayer2Objects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDPlayer2Objects1[k] = gdjs.test_32sceneCode.GDPlayer2Objects1[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDPlayer2Objects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDFoxObjects1 */
/* Reuse gdjs.test_32sceneCode.GDPlayer2Objects1 */
gdjs.test_32sceneCode.GDHitImpactObjects1.length = 0;

{for(var i = 0, len = gdjs.test_32sceneCode.GDFoxObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDFoxObjects1[i].deleteFromScene(runtimeScene);
}
}
{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDHitImpactObjects1Objects, (( gdjs.test_32sceneCode.GDPlayer2Objects1.length === 0 ) ? 0 :gdjs.test_32sceneCode.GDPlayer2Objects1[0].getCenterXInScene()), (( gdjs.test_32sceneCode.GDPlayer2Objects1.length === 0 ) ? 0 :gdjs.test_32sceneCode.GDPlayer2Objects1[0].getCenterYInScene()), "");
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("devil"), gdjs.test_32sceneCode.GDdevilObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDdevilObjects1.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDdevilObjects1[i].getVariableString(gdjs.test_32sceneCode.GDdevilObjects1[i].getVariables().getFromIndex(0)) == "right" ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDdevilObjects1[k] = gdjs.test_32sceneCode.GDdevilObjects1[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDdevilObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Devil_right_marker"), gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects1);
/* Reuse gdjs.test_32sceneCode.GDdevilObjects1 */
{for(var i = 0, len = gdjs.test_32sceneCode.GDdevilObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDdevilObjects1[i].addForceTowardObject((gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects1.length !== 0 ? gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects1[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects1);
gdjs.copyArray(runtimeScene.getObjects("spikes"), gdjs.test_32sceneCode.GDspikesObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDspikesObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.test_32sceneCode.GDPlayer2Objects1 */
gdjs.test_32sceneCode.GDConfettiObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDConfettiObjects1Objects, (( gdjs.test_32sceneCode.GDPlayer2Objects1.length === 0 ) ? 0 :gdjs.test_32sceneCode.GDPlayer2Objects1[0].getCenterXInScene()), (( gdjs.test_32sceneCode.GDPlayer2Objects1.length === 0 ) ? 0 :gdjs.test_32sceneCode.GDPlayer2Objects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.test_32sceneCode.GDPlayer2Objects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDPlayer2Objects1[i].deleteFromScene(runtimeScene);
}
}

{ //Subevents
gdjs.test_32sceneCode.eventsList5(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("devil"), gdjs.test_32sceneCode.GDdevilObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDdevilObjects1.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDdevilObjects1[i].getVariableString(gdjs.test_32sceneCode.GDdevilObjects1[i].getVariables().getFromIndex(0)) == "left" ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDdevilObjects1[k] = gdjs.test_32sceneCode.GDdevilObjects1[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDdevilObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Devil_left_marker2"), gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1);
/* Reuse gdjs.test_32sceneCode.GDdevilObjects1 */
{for(var i = 0, len = gdjs.test_32sceneCode.GDdevilObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDdevilObjects1[i].addForceTowardObject((gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1.length !== 0 ? gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1[0] : null), 300, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Devil_left_marker2"), gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1);
gdjs.copyArray(runtimeScene.getObjects("devil"), gdjs.test_32sceneCode.GDdevilObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDdevilObjects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDDevil_95959595left_95959595marker2Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() >= 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("portal_closed"), gdjs.test_32sceneCode.GDportal_9595closedObjects1);
{for(var i = 0, len = gdjs.test_32sceneCode.GDportal_9595closedObjects1.length ;i < len;++i) {
    gdjs.test_32sceneCode.GDportal_9595closedObjects1[i].getBehavior("Animation").setAnimationName("portal_open");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player2"), gdjs.test_32sceneCode.GDPlayer2Objects1);
gdjs.copyArray(runtimeScene.getObjects("portal_closed"), gdjs.test_32sceneCode.GDportal_9595closedObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDPlayer2Objects1Objects, gdjs.test_32sceneCode.mapOfGDgdjs_9546test_959532sceneCode_9546GDportal_95959595closedObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.test_32sceneCode.GDportal_9595closedObjects1.length;i<l;++i) {
    if ( gdjs.test_32sceneCode.GDportal_9595closedObjects1[i].getBehavior("Animation").getAnimationName() == "portal_open" ) {
        isConditionTrue_0 = true;
        gdjs.test_32sceneCode.GDportal_9595closedObjects1[k] = gdjs.test_32sceneCode.GDportal_9595closedObjects1[i];
        ++k;
    }
}
gdjs.test_32sceneCode.GDportal_9595closedObjects1.length = k;
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "", false);
}
}

}


};

gdjs.test_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.test_32sceneCode.GDground_9595TileObjects1.length = 0;
gdjs.test_32sceneCode.GDground_9595TileObjects2.length = 0;
gdjs.test_32sceneCode.GDground_9595TileObjects3.length = 0;
gdjs.test_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.test_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.test_32sceneCode.GDNewSpriteObjects3.length = 0;
gdjs.test_32sceneCode.GDPlayer2Objects1.length = 0;
gdjs.test_32sceneCode.GDPlayer2Objects2.length = 0;
gdjs.test_32sceneCode.GDPlayer2Objects3.length = 0;
gdjs.test_32sceneCode.GDFoxObjects1.length = 0;
gdjs.test_32sceneCode.GDFoxObjects2.length = 0;
gdjs.test_32sceneCode.GDFoxObjects3.length = 0;
gdjs.test_32sceneCode.GDCarrotObjects1.length = 0;
gdjs.test_32sceneCode.GDCarrotObjects2.length = 0;
gdjs.test_32sceneCode.GDCarrotObjects3.length = 0;
gdjs.test_32sceneCode.GDleft_9595markerObjects1.length = 0;
gdjs.test_32sceneCode.GDleft_9595markerObjects2.length = 0;
gdjs.test_32sceneCode.GDleft_9595markerObjects3.length = 0;
gdjs.test_32sceneCode.GDright_9595markerObjects1.length = 0;
gdjs.test_32sceneCode.GDright_9595markerObjects2.length = 0;
gdjs.test_32sceneCode.GDright_9595markerObjects3.length = 0;
gdjs.test_32sceneCode.GDHunger_9595meaterObjects1.length = 0;
gdjs.test_32sceneCode.GDHunger_9595meaterObjects2.length = 0;
gdjs.test_32sceneCode.GDHunger_9595meaterObjects3.length = 0;
gdjs.test_32sceneCode.GDConfettiObjects1.length = 0;
gdjs.test_32sceneCode.GDConfettiObjects2.length = 0;
gdjs.test_32sceneCode.GDConfettiObjects3.length = 0;
gdjs.test_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.test_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.test_32sceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.test_32sceneCode.GDHitImpactObjects1.length = 0;
gdjs.test_32sceneCode.GDHitImpactObjects2.length = 0;
gdjs.test_32sceneCode.GDHitImpactObjects3.length = 0;
gdjs.test_32sceneCode.GDspikesObjects1.length = 0;
gdjs.test_32sceneCode.GDspikesObjects2.length = 0;
gdjs.test_32sceneCode.GDspikesObjects3.length = 0;
gdjs.test_32sceneCode.GDdevilObjects1.length = 0;
gdjs.test_32sceneCode.GDdevilObjects2.length = 0;
gdjs.test_32sceneCode.GDdevilObjects3.length = 0;
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects1.length = 0;
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects2.length = 0;
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects3.length = 0;
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1.length = 0;
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects2.length = 0;
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects3.length = 0;
gdjs.test_32sceneCode.GDportal_9595closedObjects1.length = 0;
gdjs.test_32sceneCode.GDportal_9595closedObjects2.length = 0;
gdjs.test_32sceneCode.GDportal_9595closedObjects3.length = 0;
gdjs.test_32sceneCode.GDportal_9595openObjects1.length = 0;
gdjs.test_32sceneCode.GDportal_9595openObjects2.length = 0;
gdjs.test_32sceneCode.GDportal_9595openObjects3.length = 0;

gdjs.test_32sceneCode.eventsList6(runtimeScene);
gdjs.test_32sceneCode.GDground_9595TileObjects1.length = 0;
gdjs.test_32sceneCode.GDground_9595TileObjects2.length = 0;
gdjs.test_32sceneCode.GDground_9595TileObjects3.length = 0;
gdjs.test_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.test_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.test_32sceneCode.GDNewSpriteObjects3.length = 0;
gdjs.test_32sceneCode.GDPlayer2Objects1.length = 0;
gdjs.test_32sceneCode.GDPlayer2Objects2.length = 0;
gdjs.test_32sceneCode.GDPlayer2Objects3.length = 0;
gdjs.test_32sceneCode.GDFoxObjects1.length = 0;
gdjs.test_32sceneCode.GDFoxObjects2.length = 0;
gdjs.test_32sceneCode.GDFoxObjects3.length = 0;
gdjs.test_32sceneCode.GDCarrotObjects1.length = 0;
gdjs.test_32sceneCode.GDCarrotObjects2.length = 0;
gdjs.test_32sceneCode.GDCarrotObjects3.length = 0;
gdjs.test_32sceneCode.GDleft_9595markerObjects1.length = 0;
gdjs.test_32sceneCode.GDleft_9595markerObjects2.length = 0;
gdjs.test_32sceneCode.GDleft_9595markerObjects3.length = 0;
gdjs.test_32sceneCode.GDright_9595markerObjects1.length = 0;
gdjs.test_32sceneCode.GDright_9595markerObjects2.length = 0;
gdjs.test_32sceneCode.GDright_9595markerObjects3.length = 0;
gdjs.test_32sceneCode.GDHunger_9595meaterObjects1.length = 0;
gdjs.test_32sceneCode.GDHunger_9595meaterObjects2.length = 0;
gdjs.test_32sceneCode.GDHunger_9595meaterObjects3.length = 0;
gdjs.test_32sceneCode.GDConfettiObjects1.length = 0;
gdjs.test_32sceneCode.GDConfettiObjects2.length = 0;
gdjs.test_32sceneCode.GDConfettiObjects3.length = 0;
gdjs.test_32sceneCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.test_32sceneCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.test_32sceneCode.GDNewTiledSpriteObjects3.length = 0;
gdjs.test_32sceneCode.GDHitImpactObjects1.length = 0;
gdjs.test_32sceneCode.GDHitImpactObjects2.length = 0;
gdjs.test_32sceneCode.GDHitImpactObjects3.length = 0;
gdjs.test_32sceneCode.GDspikesObjects1.length = 0;
gdjs.test_32sceneCode.GDspikesObjects2.length = 0;
gdjs.test_32sceneCode.GDspikesObjects3.length = 0;
gdjs.test_32sceneCode.GDdevilObjects1.length = 0;
gdjs.test_32sceneCode.GDdevilObjects2.length = 0;
gdjs.test_32sceneCode.GDdevilObjects3.length = 0;
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects1.length = 0;
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects2.length = 0;
gdjs.test_32sceneCode.GDDevil_9595right_9595markerObjects3.length = 0;
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects1.length = 0;
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects2.length = 0;
gdjs.test_32sceneCode.GDDevil_9595left_9595marker2Objects3.length = 0;
gdjs.test_32sceneCode.GDportal_9595closedObjects1.length = 0;
gdjs.test_32sceneCode.GDportal_9595closedObjects2.length = 0;
gdjs.test_32sceneCode.GDportal_9595closedObjects3.length = 0;
gdjs.test_32sceneCode.GDportal_9595openObjects1.length = 0;
gdjs.test_32sceneCode.GDportal_9595openObjects2.length = 0;
gdjs.test_32sceneCode.GDportal_9595openObjects3.length = 0;


return;

}

gdjs['test_32sceneCode'] = gdjs.test_32sceneCode;
