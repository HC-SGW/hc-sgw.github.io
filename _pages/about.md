---
layout: home
title: About
permalink: /
body_class: home-page
subtitle: Undergraduate researcher · <a href="https://www.rice.edu/">Rice University</a>
avatar:
  image: avatar.png
  alt: Harvey Chen's GitHub avatar
profile: false
selected_papers: false
social: false
announcements:
  enabled: false
latest_posts:
  enabled: false
---

I'm Harvey, an Electrical and Computer Engineering undergraduate at Rice University. I expect to graduate in May 2027.

I work with [Prof. Santiago Segarra](https://scholar.google.com/citations?user=O1aSMXQAAAAJ&hl=en) on generative methods for graph reconstruction and [Prof. César A. Uribe](https://scholar.google.com/citations?user=b_uG-kEAAAAJ&hl=en) on task-based alignment of occupational taxonomies.

<aside class="phd-note" aria-label="PhD opportunities" markdown="1">
**Seeking PhD opportunities for Fall 2027.** My research interests include inverse problems, generative modeling, flow matching, and diffusion models, which I currently study through graph reconstruction. Please reach out to me at [hc80@rice.edu](mailto:hc80@rice.edu).
</aside>

<nav class="profile-links" aria-label="Professional profiles">
  <a href="{{ '/assets/pdf/Haoming_Harvey_Chen_CV.pdf' | relative_url }}">CV <span class="link-note">(PDF)</span></a>
  <a href="https://scholar.google.com/citations?user=PmD3rcMAAAAJ">Google Scholar</a>
  <a href="https://github.com/HC-SGW">GitHub</a>
  <a href="https://www.linkedin.com/in/haoming-chen-80989b292/">LinkedIn</a>
</nav>

<section class="home-section" aria-labelledby="home-research-heading">
  <h2 id="home-research-heading">Research</h2>
  <ol class="paper-list">
    <li>
      <p class="paper-rail"><abbr class="rail-venue is-published" title="Transactions on Machine Learning Research">TMLR</abbr> <span class="rail-year">2026</span> <span class="rail-status">Published</span></p>
      <div class="paper-body">
        <h3><a href="https://openreview.net/forum?id=9sEWrLXGPp">Prior-Informed Flow Matching for Graph Reconstruction</a></h3>
        {% include author-list.liquid authors="chen,zilberstein,segarra" %}
        <p class="paper-summary">Flow matching that starts from a local structural prior to reconstruct graphs from partial observations.</p>
        <nav class="publication-links" aria-label="PIFM links">
          {% include website-button.liquid paper="pifm" %}
          <a href="https://openreview.net/forum?id=9sEWrLXGPp">Paper</a>
          <a href="https://arxiv.org/abs/2601.22107">arXiv</a>
          <a href="https://github.com/HC-SGW/PIFM">Code</a>
          <a href="{{ '/research/#pifm' | relative_url }}">Summary <span aria-hidden="true">→</span></a>
        </nav>
      </div>
    </li>
    <li>
      <p class="paper-rail"><span class="rail-venue">arXiv</span> <span class="rail-year">2026</span> <span class="rail-status">Under review at ICASSP 2027</span></p>
      <div class="paper-body">
        <h3><a href="https://arxiv.org/abs/2609.32980">Feasible Flow Matching for Graph Reconstruction via Within-Sampling Primal-Dual Guidance</a></h3>
        {% include author-list.liquid authors="chen,zilberstein,paternain,segarra" %}
        <p class="paper-summary">Adaptive primal–dual guidance for incorporating structural constraints into graph reconstruction without retraining.</p>
        <nav class="publication-links" aria-label="CPD-PIFM links">
          {% include website-button.liquid paper="cpd-pifm" %}
          <a href="https://arxiv.org/abs/2609.32980">Paper</a>
          <a href="{{ '/research/#cpd-pifm' | relative_url }}">Summary <span aria-hidden="true">→</span></a>
        </nav>
      </div>
    </li>
    <li>
      <p class="paper-rail"><abbr class="rail-venue" title="In preparation">In prep.</abbr> <span class="rail-status">TL;DR 2026 poster</span></p>
      <div class="paper-body">
        <h3><a href="{{ '/research/#occupation-translator' | relative_url }}">Translating Occupations Across Taxonomies With Inspectable Task Correspondences</a></h3>
        {% include author-list.liquid authors="chen,xu,loaiza,uribe" %}
        <p class="paper-summary">Ranking candidate occupations by exact optimal transport between task statements, with the transport plan as an inspectable task correspondence.</p>
        <nav class="publication-links" aria-label="Occupation Translator links">
          {% include website-button.liquid paper="occupation-translator" %}
          <a href="{{ '/research/#occupation-translator' | relative_url }}">Summary <span aria-hidden="true">→</span></a>
        </nav>
      </div>
    </li>
  </ol>
</section>

<section class="home-section" aria-labelledby="home-projects-heading">
  <h2 id="home-projects-heading">Projects</h2>
  <ul class="paper-list">
    <li>
      <p class="paper-rail"><abbr class="rail-venue" title="Senior capstone design, Rice University, team of seven">Capstone</abbr> <span class="rail-year">2026–27</span> <span class="rail-status">In progress</span></p>
      <div class="paper-body">
        <h3><a href="{{ '/projects/cerberus/' | relative_url }}">Cerberus: an autonomous security patrol rover</a></h3>
        <p class="paper-summary">A rover that patrols a storage lot at night and alerts an operator when it sees a person. I work on person detection on the onboard computer, the operator dashboard and live video, and the computer's backup power.</p>
        <nav class="publication-links" aria-label="Cerberus links">
          <a href="{{ '/projects/cerberus/' | relative_url }}">Project page <span aria-hidden="true">→</span></a>
        </nav>
      </div>
    </li>
  </ul>
</section>
