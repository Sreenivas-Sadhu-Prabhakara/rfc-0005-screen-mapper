# Sharing kit — Logical Screen Mapper

## One-sentence benefit

Place the same drawing on different screens and see how resolution changes the accuracy of its points.

## Short share post

Try Logical Screen Mapper: Place the same drawing on different screens and see how resolution changes the accuracy of its points. A free, interactive educational tool inspired by RFC 5. https://sreenivas-sadhu-prabhakara.github.io/rfc-0005-screen-mapper/

## Longer community post

RFC 5 describes a shared square display with coordinates from −1 to +1, so applications can describe points independently of a particular screen. It also describes counterclockwise rotation in radians. This calculator uses that coordinate idea to show how one drawing survives a change in display size.

Map editable normalized points to a rectangular pixel display using a centered square, preview the connected points, and inspect rounded pixel locations and quantization error. Place the same drawing on different screens and see how resolution changes the accuracy of its points. This is an original educational interpretation of a 1969 document with official status UNKNOWN, not a current standard. Original educational mapping: pixel centers range from 0 to width−1 and 0 to height−1. The largest centered square fits inside that rectangle without stretching; screen y increases downward. Rotation is around the origin in counterclockwise radians. Applying it to this point list is our convention, not a claim about DEL PREG execution. Rotated points outside the logical square are rejected. Pixel locations round to the nearest integer (half ties toward the larger coordinate), and the error is Euclidean distance after mapping the rounded pixels back to logical space. Fractional margins can place rounded pixels just outside the ideal square. Connecting consecutive points is a preview convention. This does not implement display buffers, semi-trees, curves or intensity.

It runs locally in your browser after loading, with no account, tracking or input uploads. Try the example below and discuss what the model teaches and what the original source leaves unanswered.

Website: https://sreenivas-sadhu-prabhakara.github.io/rfc-0005-screen-mapper/
Source: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0005-screen-mapper
RFC: https://www.rfc-editor.org/rfc/rfc5.txt
Errata: https://www.rfc-editor.org/errata/rfc5

## Small teaching exercise

Load the diamond on a 640 × 480 display. Its top point maps to pixel (320, 48), with rounding error about 0.00213 logical units. Try the 12 × 8 preset, then the large display again. Which points change most? Rotate by 1.5707963267948966 radians: where does the right-hand point go?

## Sharing notes

Prepared copy only; no messages or social posts have been sent. The runner will publish and verify the destination links before this kit is ready to share. Adapt the post to your community, invite source-grounded corrections and collect voluntary feedback rather than tracking visitors.
