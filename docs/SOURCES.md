# Source Audit

Initial review performed 2026-09-23. Source and license evidence links pin the
reviewed upstream commit. Re-open the official docs and current registry
manifest before each adoption; this file is an audit trail, not a permanent
legal opinion.

| Source | Selected pilot entries | Verified scope | Boundary |
| --- | --- | --- | --- |
| Motion | React animation API | MIT license pinned to `823947dcc1703fb7a99e9801dddafb423c34fa76` | The catalog points to the license file; docs/examples remain references unless separately licensed. |
| Kokonut UI | Shapes Hero, Background Paths, Stack, Dynamic Text, Slide Text Button | Each selected component source has an `@license: MIT` header at `83eec6d982d400a18438001a8efdbac1f159dd43`; root MIT license is pinned too | Recheck registry output and its dependencies before adoption; do not assume separately marketed Pro material is included. |
| Bklit UI | Line Chart | Repository README scopes MIT to `packages/ui` / registry chart components at `0dfdfc57ca068470ccfb93c4501cebc555c9054d` | Bklit Studio is proprietary; do not copy or redistribute its implementation. The former `ui.bklit.com` docs URL redirects to the current `bklit.com` docs. |

## Primary evidence

- Motion React animation docs: <https://motion.dev/docs/react-animation>
- Motion package license: <https://github.com/motiondivision/motion/blob/823947dcc1703fb7a99e9801dddafb423c34fa76/packages/motion/LICENSE.md>
- Kokonut UI license: <https://github.com/kokonut-labs/kokonutui/blob/83eec6d982d400a18438001a8efdbac1f159dd43/LICENSE>
- Kokonut Shapes Hero: <https://kokonutui.com/docs/backgrounds/shape-hero>
- Kokonut Background Paths: <https://kokonutui.com/docs/backgrounds/background-paths>
- Kokonut Stack: <https://kokonutui.com/docs/cards/card-stack>
- Kokonut Dynamic Text: <https://kokonutui.com/docs/texts/dynamic-text>
- Kokonut Slide Text Button: <https://kokonutui.com/docs/buttons/slide-text-button>
- Bklit UI license scope: <https://github.com/bklit/bklit-ui/blob/0dfdfc57ca068470ccfb93c4501cebc555c9054d/README.md#license>
- Bklit Line Chart: <https://bklit.com/docs/components/line-chart>
