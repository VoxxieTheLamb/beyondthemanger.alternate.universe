# COMPUTER NOTES

---

## CSS

### Cascading Style Sheets
* The language you use to make HTML look pretty.
* Has three main ways to apply it:
    - External: Using `<link rel="stylesheet" href="Styles.css">` in the `<head>`.
    - Internal: Using `<style>` tags in the `<head>`.
    - Inline: Using the `style` attribute directly inside HTML elements.
* Three important CSS layout concepts:
    - The Box Model
    - Flexbox
    - CSS Grid

### THE BOX MODEL
* The Box Model describes how CSS calculates the space an element occupies.
* Its four components, from inside to outside:
    - Content: The actual material inside an HTML element, such as text or images.
        * It forms the innermost part of the Box Model.
    - Padding: The space right beside the content.
        * Used to create space between the *content* and the *border*.
    - Border: The visible/invisible line surrounding the padding and content. Often called in CSS with `border: [SIZE]px [TYPE] [COLOR]`, for example: `border: 2px dashed #FFFFFF`.
    - Margin: The outermost section of the Box Model, encompassing everything inside it.
        * Also creates space outside the border, separating the element from other elements.

### SELECTED STYLE SHEET TECHNIQUES

#### font-family
* The type of font you see on screen.
* It has a multitude of fonts, including
    * <span style="font-family: 'Times New Roman'"> Times New Roman </span>
    * <span style="font-family: Verdana"> Verdana </span>
    * <span style="font-family: 'Segoe UI'"> Segoe UI </span>
    * <span style="font-family: 'Comic Sans MS'"> Comic Sans </span>
* Usually used for aesthetics, though can also convey formality and make a website more pleasing to the eyes.
* Fonts can be grouped into generic families:
    - Serif: <span style="font-family: serif">Fonts with small decorative strokes. </span>
    - <span style="font-family: sans-serif">Sans-serif: Fonts without decorative strokes.</span>
    - <span style="font-family: monospace">Monospace: Fonts where every character occupies equal horizontal space. </span>
* You can group multiple families together, in case one font fails to load, like this: `<span style="font-family: Verdana, 'Segoe UI', Arial, 'Comic Sans MS', sans-serif;">Hai</span>`

#### font-size
* Determines how large or small text appears on a webpage.
* Can use several units of measurement:
    - `px` (Pixels): An absolute CSS length unit commonly used to specify text size.
    - `em`: A relative unit based on the font size of the element's parent (for `font-size`).
    - `rem`: A relative unit based on the root element's font size.
    - `%` (Percentage): Specifies font size relative to the parent's font size.
    - `vw` (Viewport Width): 1vw is equal to 1% of the viewport's width.
    - `vh` (Viewport Height): 1vh is equal to 1% of the viewport's height.
* CSS also has seven predefined font-size keywords:
    - `xx-small`
    - `x-small`
    - `small`
    - `medium`
    - `large`
    - `x-large`
    - `xx-large`
* Example: `font-size: 1.5rem;`

#### font-style
* Controls the *slant* of the text. There are three main types:
    - `normal`: The <span style="font-style: normal"> normal type. </span>
    - `italic`: The <span style="font-style: italic"> Italic type. </span>
    - `oblique`: The <span style="font-style: oblique"> Oblique type. </span>
* Often for *emphasis* on certain words.
* * `italic` usually uses a specially designed italic typeface, while `oblique` generally slants the normal typeface.

#### font-weight
* Controls the **weight** of the text.
    - `lighter`: The <span style="font-weight: lighter"> lighter type. </span>
    - `normal`: The <span style="font-weight: normal"> normal type. </span>
    - `bold`: The <span style="font-weight: bold"> bold type. </span>
    - `bolder`: The <span style="font-weight: bolder"> bolder type. </span>
    - `{NUMBER}`: A number from 1 to 1000, <span style="font-weight: 100"> it allows! </span>
* Often for **extra emphasis** on certain words.
---

## PAGE LAYOUT

### Layout Tables
* A method of arranging webpage content using HTML tables.
* Uses `<table>`, `<tr>`, and `<td>` elements to organize content into rows and columns.
* Originally used to create webpage layouts before modern CSS layout techniques became common.
* Not recommended for modern page layouts because tables are intended primarily for displaying tabular data.

### CSS Positioning
* A CSS technique used to control where HTML elements appear on a webpage.
* Uses the `position` property, which has five main values:
    - `static`: The default positioning behavior. Elements follow the normal document flow.
    - `relative`: Positions an element relative to its normal position.
    - `absolute`: Positions an element relative to its nearest positioned ancestor.
    - `fixed`: Positions an element relative to the viewport, usually staying in place while scrolling.
    - `sticky`: Behaves like a relatively positioned element until a scrolling threshold is reached, then sticks in place.
* Often used alongside properties such as `top`, `right`, `bottom`, and `left`.

### Layout Tables vs. CSS Positioning
* Layout tables use HTML table elements to organize content into rows and columns.
* CSS positioning uses CSS properties to control the placement of elements.
* CSS is generally preferred for modern webpage layouts because it separates content structure from presentation.

---

## SPAN AND DIV TAGS

### `<span>`
* An inline HTML container used to group small portions of content.
* Does not normally start on a new line.
* Often used to apply CSS styling to specific words or sections of text.
* Example: `<span style="color: red;">Hello!</span>`

### `<div>`
* A block-level HTML container used to group larger sections of content.
* Normally starts on a new line and occupies the available width.
* Often used to organize webpage sections and apply CSS styling to groups of elements.
* Example: `<div style="background-color: lightblue;">Hello!</div>`

### Differences Between Span and Div
* `<span>` is an inline element, while `<div>` is a block-level element by default.
* `<span>` is commonly used for small portions of text, while `<div>` is commonly used for larger sections of a webpage.
* Both can be styled using CSS and can contain other HTML elements, subject to HTML nesting rules.
