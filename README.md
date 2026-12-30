**한국어** · [English](README.en.md)

# Mollu

디스코드 메시지를 번역해 원문 바로 아래에 붙여 주는 BetterDiscord 플러그인입니다.

> 1.5 버전대에서는 **Undertone** 이라는 이름을 썼습니다. 자동 업데이트를 받으면 다시 Mollu 로 돌아오고, 설정과 API 키도 그대로 옮겨집니다.

## 기능

- 고른 서버(또는 모든 서버)와 DM 의 메시지를 원하는 언어로 번역합니다. 언어는 15개 중에서 고를 수 있습니다.
- **자동 모드**는 화면에 보이는 메시지를 알아서 번역하고, **수동 모드**는 `번역` 버튼을 누른 메시지만 번역합니다.
- 내가 보내는 메시지도 번역해서 보낼 수 있습니다. 예를 들어 한국어로 쓰면 영어로 바뀌어 나갑니다.
- 한 번 번역한 문장은 저장해 두기 때문에 같은 문장에 요금이 두 번 들지 않습니다.
- 새 버전이 나오면 서명을 확인한 뒤 설치할지 물어봅니다.

## 설치

1. [nyabi.me](https://www.nyabi.me/ko/mollu-discord/) 에서 **Mollu.plugin.js** 를 받습니다.
2. BetterDiscord 설정 → Plugins → **Open Plugins Folder** 를 눌러 열리는 폴더에 넣습니다.
3. 플러그인 목록에서 **Mollu** 를 켭니다.

BetterDiscord 1.14.0 이상이 필요합니다.

## 시작하기

번역은 외부 서비스를 거치므로 API 키가 필요합니다. 아래 다섯 곳 중 하나에서 받으세요.

| 서비스 | 요금 | 발급처 |
| --- | --- | --- |
| **DeepL** | 매달 50만 자까지 무료 | [deepl.com/pro-api](https://www.deepl.com/pro-api) |
| **Google Gemini** | 무료 사용량 있음 | [aistudio.google.com](https://aistudio.google.com) |
| **DeepSeek** | 유료, 매우 저렴 | [platform.deepseek.com](https://platform.deepseek.com) |
| **OpenAI** | 유료, 기본 모델은 저렴 | [platform.openai.com](https://platform.openai.com) |
| **Anthropic Claude** | 유료 | [platform.claude.com](https://platform.claude.com) |

무료로 시작하기에는 DeepL 이 가장 간단합니다. 말투나 속어까지 자연스럽게 옮기려면 나머지 서비스가 낫습니다.

키를 받았으면 플러그인 설정에서 다음을 합니다.

1. `번역 백엔드` 에서 서비스를 고르고, `API 키` 칸에 키를 붙여 넣습니다.
2. 서버 아이콘을 우클릭 → **Mollu로 번역** 을 켭니다. 모든 서버에서 번역하려면 `모든 서버에서 번역` 을 켭니다.
3. DM 도 번역하려면 `DM 도 번역` 을 켭니다.

나머지 설정은 항목마다 설명이 붙어 있습니다.

> **Gemini 무료 사용량 주의**: 보낸 내용이 구글의 학습에 쓰입니다. 이 플러그인은 다른 사람의 메시지를 보내므로, 그 사람들의 대화도 학습에 쓰이게 됩니다.

## 단축키

| 기본값 | 하는 일 |
| --- | --- |
| `Ctrl+Shift+T` | 자동 번역 켜기 / 끄기 |
| `Ctrl+Shift+O` | 보내는 메시지 번역 켜기 / 끄기 |

단축키는 설정의 `세부 설정` 에서 바꿀 수 있습니다.

## 번역이 안 보일 때

- 번역할 언어가 서버에서 쓰는 언어와 같으면 번역할 게 없습니다. 예를 들어 한국어 서버에서 번역할 언어를 한국어로 두면 아무것도 번역되지 않습니다.
- 내 메시지는 기본적으로 번역하지 않습니다. 직접 시험해 보려면 `세부 설정` 의 `내 메시지도 번역` 을 켜세요.
- `번역 실패` 가 떠도 API 키나 잔액 문제가 아니면, 메시지가 화면에 있는 동안 1분 뒤 알아서 다시 시도합니다(최대 3번). 바로 다시 하려면 그 줄을 클릭하세요.
- 번역이 이상하게 나왔으면 메시지를 우클릭 → **Mollu로 다시 번역** 을 누르세요.
- 디스코드가 크게 업데이트된 직후에는 번역이 표시되지 않을 수 있습니다. 플러그인 업데이트를 기다려 주세요.

## 개인정보

- 번역이 필요한 메시지의 본문만 번역 서비스로 보냅니다. 멘션·이모지·링크·코드는 다른 기호로 바꿔서 보냅니다.
- `DM 도 번역` 이나 `보내는 메시지도 번역` 을 켜면 DM 과 내가 쓴 글도 같은 곳으로 보내집니다.
- API 키와 번역 결과는 플러그인 폴더의 `Mollu.config.json` 에 암호화 없이 저장됩니다. 이 파일은 남에게 보여 주지 마세요. 저장된 내용을 모두 지우려면 플러그인을 끄고 이 파일을 삭제하면 됩니다.

## 배포 (관리자용)

파일은 `dl.nyabi.me` 에서 제공하고, 자동 업데이트는 서명된 파일만 설치합니다. 서명은 두 가지입니다. 플러그인은 `Mollu.plugin.js.sig` 를, 배포 서버는 `dl-publisher` 의 `sign_release.py` 가 만드는 `release.json.sig` 를 확인합니다.

1. 처음 한 번 `npm run keygen` 으로 플러그인 서명 키를 만듭니다. 개인키는 `~/.config/mollu/update-signing-key.pem` 에 저장되니 맥북 밖에도 백업해 두세요. 잃어버리면 이미 배포된 빌드는 더 이상 업데이트를 받을 수 없습니다.
2. `meta.json` 과 `package.json` 의 버전을 올리고, `npm test` 로 만든 `dist/` 까지 커밋한 뒤 같은 버전의 태그(`v1.6.0` 등)를 Gitea 에 푸시합니다.
3. `npm run sign -- --key="$HOME/.config/mollu/update-signing-key.pem"` 으로 서명합니다.
4. Gitea 에 그 태그의 릴리스 초안을 만들고 `Mollu.plugin.js` 와 `Mollu.plugin.js.sig` 를 올립니다.
5. `dl-publisher` 에서 `sign_release.py mollu v1.6.0` 을 실행합니다.

GitHub 에는 새 주소를 알려 주는 전환 버전만 한 번 올립니다. 이때는 `.github/workflows/release.yml` 이 옛 키로 서명하고, `Undertone.plugin.js` 도 1.5.x 버전을 위해 함께 올립니다.
