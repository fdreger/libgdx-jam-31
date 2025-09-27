<?xml version="1.0" encoding="UTF-8"?>
<tileset version="1.9" tiledversion="1.9.2" name="District" tilewidth="8" tileheight="8" tilecount="960" columns="32">
 <image source="ui/District.png" width="256" height="240"/>
 <tile id="14">
  <properties>
   <property name="no-collision" type="bool" value="true"/>
  </properties>
 </tile>
 <tile id="26">
  <animation>
   <frame tileid="14" duration="800"/>
   <frame tileid="0" duration="400"/>
  </animation>
 </tile>
 <tile id="27">
  <animation>
   <frame tileid="14" duration="2300"/>
   <frame tileid="0" duration="1800"/>
  </animation>
 </tile>
 <tile id="218">
  <animation>
   <frame tileid="206" duration="1600"/>
   <frame tileid="192" duration="150"/>
  </animation>
 </tile>
 <tile id="219">
  <animation>
   <frame tileid="302" duration="1600"/>
   <frame tileid="288" duration="90"/>
  </animation>
 </tile>
 <tile id="224" class="hero">
  <properties>
   <property name="type" value="hero"/>
  </properties>
 </tile>
 <tile id="298" class="bouncer">
  <properties>
   <property name="bounces" type="bool" value="true"/>
   <property name="dx" type="float" value="0"/>
   <property name="dy" type="float" value="0"/>
   <property name="kills" type="bool" value="true"/>
  </properties>
  <animation>
   <frame tileid="298" duration="100"/>
   <frame tileid="202" duration="100"/>
  </animation>
 </tile>
 <tile id="435">
  <properties>
   <property name="no-collision" type="bool" value="true"/>
   <property name="savePoint" type="bool" value="true"/>
  </properties>
  <animation>
   <frame tileid="435" duration="100"/>
   <frame tileid="115" duration="100"/>
   <frame tileid="51" duration="100"/>
   <frame tileid="147" duration="100"/>
   <frame tileid="339" duration="100"/>
   <frame tileid="531" duration="100"/>
  </animation>
 </tile>
</tileset>
