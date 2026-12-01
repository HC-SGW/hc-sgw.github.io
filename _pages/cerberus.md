---
layout: page
title: "Cerberus: an autonomous security patrol rover"
permalink: /projects/cerberus/
description: A rover that patrols a storage lot at night and tells the operator what it sees.
nav: false
---

<p class="paper-meta"><span class="paper-status">In progress</span> Senior capstone design · Rice University · team of seven · 2026–2027</p>

<div class="research-figure-grid">
  <figure class="research-figure">
    <a href="{{ '/assets/img/cerberus-rover-lab.jpg' | relative_url }}"><img class="is-flush" src="{{ '/assets/img/cerberus-rover-lab.jpg' | relative_url }}" alt="Photo of the rover on a black lab bench: a black four-wheel base with large off-road tires, a flat white enclosure on top, and a small white camera on the enclosure." width="960" height="720" fetchpriority="high"></a>
    <figcaption>The rover on a lab bench, with the camera on top of a white enclosure.</figcaption>
  </figure>
  <figure class="research-figure">
    <a href="{{ '/assets/img/cerberus-rover-outdoors.jpg' | relative_url }}"><img class="is-flush" src="{{ '/assets/img/cerberus-rover-outdoors.jpg' | relative_url }}" alt="Photo of the bare four-wheel base outdoors on dry leaves and mulch, with its wiring and taped connectors visible on the top plate." width="960" height="720" loading="lazy" decoding="async"></a>
    <figcaption>The bare base outdoors on leaves and mulch. The rover hardware in both photos is the team's work.</figcaption>
  </figure>
</div>

Our client runs an outdoor vehicle storage lot in the Houston area. The lot has surveillance cameras, but thunderstorms and heavy rain there can knock out the power, and the cameras go down with it. At night, nobody is on site to check.

**What the owner wants:** something more dependable, which keeps working when the power is out, moves around the lot, and sends an alert the moment it sees someone.

Cerberus is a small four-wheeled rover meant to patrol the lot on its own at night. It runs on its own battery and carries a backup battery for its computer, so a power cut at the lot does not switch it off. When it notices a person, it alerts the operator with a short video clip. The operator can then take control and drive it from a phone or laptop. To keep itself powered, the rover returns to a dock that swaps its battery.

{% include cerberus-story.liquid %}

## How it fits together

<figure class="research-figure">
  <a href="{{ '/assets/img/cerberus-system-overview.png' | relative_url }}"><img src="{{ '/assets/img/cerberus-system-overview.png' | relative_url }}" alt="Block diagram in three columns. Operator: a dashboard on a phone or laptop, linked over a VPN to the rover computer. Rover computer (Jetson): a web server for the dashboard, events and control; a video stream, live and recorded, which sends video to the web server and frames to a YOLO26n detector; the detector sends events to the web server; the web server sends drive commands to a rover agent that allows one driver at a time and enforces STOP; navigation, drawn dashed and marked in test, also feeds the rover agent. Rover: a 720p camera that feeds the video stream, and a motor board that holds the wheel speed and drives the motors and encoders, linked both ways with the rover agent." width="1600" height="662" loading="lazy" decoding="async"></a>
  <figcaption>The system at a glance. Everything runs on the rover, with no cloud service in the loop. Navigation (dashed) is still in test.</figcaption>
</figure>

## My part

I work on the software that runs on the rover's computer outside navigation, and on the computer's backup power.

- **Person detection.** Integrated a YOLO person detector as a TensorRT engine on a Jetson Orin Nano (10 frames per second, three-frame confirmation). On replayed rover footage from an office, it caught 28 of 29 person appearances, with a median of 0.3 s to the first confirmed box.
- **Detector benchmark.** Benchmarked RF-DETR against the live detector on the same footage, with labels from the agreement of two larger models. It kept a confirmed box on 86% of frames with a labeled person, against 82%, at about 1.6 times the inference time.
- **Operator dashboard.** Developed the operator web dashboard (live video, event clips, manual driving), cutting live-feed delay from about 6 s to 1.1 s.
- **Backup power.** Brought up a backup power supply that ran the onboard computer from its backup battery in a bench test.

<figure class="research-figure">
  <a href="{{ '/assets/img/cerberus-dashboard-live.png' | relative_url }}"><img src="{{ '/assets/img/cerberus-dashboard-live.png' | relative_url }}" alt="Screenshot of the dashboard's Live screen. A left sidebar lists Live, Map, Events, Library and System. The main area shows the camera view of a bench, with a Delay 40 ms badge and a Boxes toggle. A side panel says nobody has control and offers a Take control button, above a card for the latest security event. Status chips at the top read rover-1, Motors offline, Manual and UPS not connected. A red STOP button sits at the bottom right." width="1600" height="775" loading="lazy" decoding="async"></a>
  <figcaption>The Live screen of the dashboard, which the rover serves as a web page. One person at a time takes control and drives with a held button, a key or a gamepad stick, and STOP is on every screen. This was taken on the bench with the motor board and backup power supply unplugged, which is what the "Motors offline" and "UPS not connected" chips report.</figcaption>
</figure>

<div class="research-figure-grid">
  <figure class="research-figure">
    <a href="{{ '/assets/img/cerberus-detector-compare.png' | relative_url }}"><img class="is-flush" src="{{ '/assets/img/cerberus-detector-compare.png' | relative_url }}" alt="The same camera frame shown twice, labelled YOLO26n (running today) on the left and RF-DETR-N (candidate) on the right. A person's arm and striped sleeve enter at the right edge of the frame. Only the right image has a red box, labelled person 45%." width="1424" height="854" loading="lazy" decoding="async"></a>
    <figcaption>One frame through both detectors. YOLO26n draws no box on the arm at the frame edge; RF-DETR-N does. YOLO26n is still the live model.</figcaption>
  </figure>
  <figure class="research-figure">
    <a href="{{ '/assets/img/cerberus-ups-board.jpg' | relative_url }}"><img class="is-flush" src="{{ '/assets/img/cerberus-ups-board.jpg' | relative_url }}" alt="Labelled photo of the backup power supply board. Labels mark the backup battery connector at the corner, the main battery input and the USB link to the Jetson at the right, the 12 V output to the Jetson power jack at the left, and the programming header, status LED and start button pins along the bottom edge." width="1450" height="870" loading="lazy" decoding="async"></a>
    <figcaption>The backup power supply board. The main battery comes in at the right, the backup battery at the corner, and the 12 V output at the left feeds the computer. On the bench, the computer booted and ran 15 minutes on the backup battery alone.</figcaption>
  </figure>
</div>

## Where it stands

The project is ongoing. Everything so far was tested indoors, in daytime, and most of the testing is still ahead in spring 2027. We will move testing to our client's lot, including at night, add a second camera and finish the dock. On my side, the battery swap with the computer running and a night test of detection are still to come. We present the rover at the design showcase in April 2027.
