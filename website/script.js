// JavaScript for the Cinematic Prompt Generator

// Wait until the DOM is fully loaded before binding event listeners
document.addEventListener('DOMContentLoaded', () => {
  const cameraSelect = document.getElementById('cameraSelect');
  const styleCheckboxes = document.querySelectorAll('#styles input[type="checkbox"]');
  const customInput = document.getElementById('customInput');
  const generateButton = document.getElementById('generateButton');
  const promptOutput = document.getElementById('promptOutput');
  const photoUpload = document.getElementById('photoUpload');
  const photoPreview = document.getElementById('photoPreview');

  /**
   * Utility function to choose a specified number of random items from an array.
   * This function returns a new array and does not modify the original array.
   * @param {Array} arr The array to sample from.
   * @param {number} num Number of items to pick.
   * @returns {Array}
   */
  function pickRandom(arr, num) {
    const temp = arr.slice();
    const result = [];
    for (let i = 0; i < num && temp.length > 0; i++) {
      const index = Math.floor(Math.random() * temp.length);
      result.push(temp.splice(index, 1)[0]);
    }
    return result;
  }

  /**
   * Handles previewing the uploaded image. This reads the file locally and
   * injects an <img> tag into the preview container. The image is not
   * uploaded or stored on any server; it remains in the user's browser.
   */
  photoUpload.addEventListener('change', () => {
    photoPreview.innerHTML = '';
    const file = photoUpload.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Uploaded preview';
      photoPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });

  /**
   * Generates a descriptive prompt based on the selected camera, chosen styles,
   * any custom descriptors and whether a photo has been uploaded. The prompt
   * aims to be evocative and cinematic, combining elements of filmmaking,
   * photography and digital art. The resulting text is inserted into the
   * readonly textarea for easy copying.
   */
  function generatePrompt() {
    const cameraValue = cameraSelect.value;
    const cameraText = cameraSelect.options[cameraSelect.selectedIndex].text;
    // Extract additional camera details from the option text (after the dash)
    const dashIndex = cameraText.indexOf('—');
    let cameraDetails = '';
    if (dashIndex !== -1) {
      cameraDetails = cameraText.substring(dashIndex + 1).trim();
    }

    // Gather selected style names and descriptions
    const selectedStyles = [];
    styleCheckboxes.forEach(cb => {
      if (cb.checked) {
        selectedStyles.push({ name: cb.value, desc: cb.dataset.desc });
      }
    });

    // Collect names and descriptive phrases separately
    const styleNames = selectedStyles.map(item => item.name);
    const styleDescriptions = selectedStyles.map(item => item.desc);

    // Adjectives to add flavour to the prompt. Feel free to expand this list.
    const adjectives = [
      'cinematic',
      'dramatic',
      'surreal',
      'vivid',
      'moody',
      'epic',
      'dreamlike',
      'atmospheric',
      'stylised',
      'evocative'
    ];
    const chosenAdjectives = pickRandom(adjectives, 2);

    // Custom user descriptors
    const custom = customInput.value.trim();

    // Start constructing the prompt
    let prompt = `Rendered in ultra‑sharp 8K resolution (7680×4320), this ${chosenAdjectives.join(' and ')} scene is captured with a ${cameraValue}.`;

    if (cameraDetails) {
      // Lowercase the first letter of the camera details for grammatical flow
      const details = cameraDetails.charAt(0).toLowerCase() + cameraDetails.slice(1);
      prompt += ` The camera’s ${details} ensures professional‑grade quality.`;
    }

    if (styleDescriptions.length > 0) {
      // Describe the visual styles, linking names with their descriptive phrases
      const paired = styleNames.map((name, idx) => {
        return `${name} (${styleDescriptions[idx]})`;
      });
      prompt += ` The visual aesthetic draws inspiration from ${paired.join(', ')}.`;
    }

    if (custom) {
      prompt += ` Additional descriptors include ${custom}.`;
    }

    if (photoUpload.files && photoUpload.files.length > 0) {
      prompt += ` The uploaded reference image is incorporated to guide composition and mood.`;
    }

    // Trim any accidental double spaces and set the output
    promptOutput.value = prompt.replace(/\s+/g, ' ').trim();
  }

  // Bind the generate function to the button
  generateButton.addEventListener('click', generatePrompt);
});

/**
 * Copies the generated prompt to the clipboard. This function selects the
 * contents of the textarea and uses the deprecated but widely supported
 * execCommand API to copy it. An alert notifies the user upon success.
 */
function copyPrompt() {
  const promptField = document.getElementById('promptOutput');
  promptField.select();
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      alert('Prompt copied to clipboard!');
    } else {
      alert('Unable to copy. Please select the text manually.');
    }
  } catch (err) {
    alert('Copying is not supported in this browser.');
  }
}