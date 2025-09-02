---
layout: page
title: Discussion Board
---
## Community Q&A

This is a space for residents to ask questions and share information about specific topics. This is not a social media feed, but a structured resource for common questions.

<div class="search-container">
  <label for="search-faq">Search topics and questions:</label>
  <input type="search" id="search-faq" class="search-input" aria-controls="faq-list" placeholder="e.g., wildlife, roads">
</div>

<div class="faq-container" id="faq-list">
  {% for question in site.data.questions %}
  <div class="faq-item filterable-item">
    <div class="faq-topic">Topic: {{ question.topic }}</div>
    <div class="faq-question">
      <h3 class="faq-q-text">Q: {{ question.question }}</h3>
    </div>
    <div class="faq-answer">
      <p class="faq-a-text">A: {{ question.answer }}</p>
    </div>
  </div>
  {% endfor %}
</div>

---

### Ask a Question

Have a new question for the community? Fill out the form below. For the live site, submitting this form will open your email client with your question ready to send to an administrator. The question will be manually added to the site's data.

<form id="ask-question-form" action="mailto:kyburzdirectory@gmail.com?subject=New%20Community%20Question" method="post" enctype="text/plain">
  <div class="form-group">
    <label for="topic">Topic</label>
    <input type="text" id="topic" name="topic" required>
  </div>
  <div class="form-group">
    <label for="question">Your Question</label>
    <textarea id="question" name="question" rows="4" required></textarea>
  </div>
  <button type="submit" class="button primary-button">Submit Question</button>
</form>

<script src="//code.tidio.co/igaqareyz6w492vi6fkhwxvhmmqam55s.js" async></script>