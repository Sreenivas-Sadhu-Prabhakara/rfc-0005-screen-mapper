# Logical Screen Mapper

Map editable normalized points to a rectangular pixel display using a centered square, preview the connected points, and inspect rounded pixel locations and quantization error.

**[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0005-screen-mapper/)** · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0005-screen-mapper) · [RFC 5](https://www.rfc-editor.org/rfc/rfc5.txt) · [Official status](https://www.rfc-editor.org/info/rfc5) · [Errata](https://www.rfc-editor.org/errata/rfc5)

## Community benefit

Place the same drawing on different screens and see how resolution changes the accuracy of its points. Intended audience: Students, graphics beginners and teachers comparing different display sizes.

## Run and test

Serve this folder with `python3 -m http.server 8000`, then open http://localhost:8000.
No build step or runtime dependencies. ES modules require HTTP serving rather than opening index.html as a file.
Run `node --test` or `npm test` with Node 22 or later. Tests cover behavior, invalid inputs and boundary cases.
All calculations, previews and exports work offline after the page and modules load. There is no service worker; offline reload is not guaranteed. No input is sent or persisted, and there is no tracking.

## Source evidence and status

UNIVERSAL HARDWARE REPRESENTATION: device-independent square coordinates; HOST-TO-USER TRANSMISSION: logical display entities; DISPLAY BUFFERS / LOGICAL SCREEN: coordinates -1 to +1 and counterclockwise radians.

Official status: **UNKNOWN** (Legacy), not HISTORIC. This 1969 discussion is not a current Internet standard.
The complete cached text was read and its SHA-256 verified: `109fae38984d28398fc1e7b9aedff78aeb43989cc4245d30f93f1f698e883d48`.
Source format: txt. Reviewed 17 December 2026 (Asia/Kolkata).
Three verified editorial errata (582, 5296, 5866) address spelling and the year; they do not repair the unfinished grammar.
The text refers to a block-diagram picture that is absent from the text copy, and includes malformed grammar and unfinished examples. The utilities do not reconstruct those missing details.
Official JSON metadata lists no formal obsoleting or updating RFCs, so no successor is asserted.

## Original interpretation and limitations

Original educational mapping: pixel centers range from 0 to width−1 and 0 to height−1. The largest centered square fits inside that rectangle without stretching; screen y increases downward. Rotation is around the origin in counterclockwise radians. Applying it to this point list is our convention, not a claim about DEL PREG execution. Rotated points outside the logical square are rejected. Pixel locations round to the nearest integer (half ties toward the larger coordinate), and the error is Euclidean distance after mapping the rounded pixels back to logical space. Fractional margins can place rounded pixels just outside the ideal square. Connecting consecutive points is a preview convention. This does not implement display buffers, semi-trees, curves or intensity.

## Example

Load the diamond on a 640 × 480 display. Its top point maps to pixel (320, 48), with rounding error about 0.00213 logical units. Try the 12 × 8 preset, then the large display again. Which points change most? Rotate by 1.5707963267948966 radians: where does the right-hand point go?

## Publication and contribution

Prepared for the daily runner to test and publish. Pages serves `main` at `/`; assets use relative paths and `.nojekyll` disables Jekyll. The source/Pages links above are intended publication destinations, not a claim of current deployment.
Report problems with a source section, expected behavior and a reproducible input. [PROMOTION.md](PROMOTION.md) contains prepared sharing copy and a teaching exercise; no messages are posted automatically.
`ci/test.yml` is an inactive optional Actions template. The current publisher cannot upload `.github/workflows` files. The daily runner enforces local tests before publication.
Original code is MIT licensed; referenced RFCs retain their own notices. Independent project, not affiliated with the IETF or RFC Editor.
