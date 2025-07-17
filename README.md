# Readme

A React Native time picker based
on [@pluto-whale-studio/repeating-wheel-picker](https://pluto-whale-studio.github.io/repeating-wheel-picker/).

Offers an inline and a modal time picker.

## Installation

```sh
npm install @pluto-whale-studio/time-picker
```

## Usage

### Inline time picker
```tsx
import {
  InlineTimePicker,
  type InlineTimePickerProps
} from "@pluto-whale-studio/time-picker";

// ...
const [duration, setDuration] = useState<string>();

return (
  <InlineTimePicker
    duration={duration}
    setDuration={setDuration}
  />
);
```

### Modal time picker
```tsx
import {
  ModalTimePicker,
  type ModalTimePickerProps,
  durationToString
} from "@pluto-whale-studio/time-picker";

// ...
const [duration, setDuration] = useState<Duration>({hours: 0, minutes: 0, seconds: 0});
const [showModal, setShowModal] = useState<boolean>(false);

return (
  <View>
    <Text>
      ${durationToString(duration)}
    </Text>
    <Button title={"Change time"} onPress={() => setShowModal(true)}/>

    <ModalTimePicker
      duration={duration}

      visible={showModal}
      setVisible={setShowModal}

      onConfirm={setDuration}
    />
  </View>
);
```

## Example

![](./assets/example-inline.gif) ![](./assets/example-modal-confirm.gif)

![](./assets/example-modal-cancel.gif) ![](./assets/example-modal-tap-out.gif)

## Contributing

Contributions are currently not intended.

## License

[MIT](LICENSE)

## [Changelog](CHANGELOG.md)

## [Impressum / Imprint](https://pluto-whale-studio.github.io/#imprint)

---
