export type CompareMethod<ObjectType = unknown> = (elementA?: ObjectType, elementB?: ObjectType) => boolean;
export type CompareMethodCollection<T> = Map<keyof T, CompareMethod>;

const areBothUndefined = <T>(a: T, b: T) => a === undefined && b === undefined;
const areBothNull = <T>(a: T, b: T) => a === null && b === null;
// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
const isFunction = (element: unknown): element is Function => element instanceof Function;
export const isDefined = <T>(value?: T | null | undefined): value is T => value !== undefined && value !== null;

type ElementCompareFunction<T> = (a: T, b: T) => boolean;

interface AreElementsEqualOverload {
  <T>(a?: T, b?: T, overrideCompareMethods?: CompareMethodCollection<T>): boolean;
  <T>(a: T[] | undefined, b: T[] | undefined, elementCompareFunction: ElementCompareFunction<T>): boolean;
}

export const containsAll = (superset: Set<unknown>, subset: Set<unknown>): boolean => {
  for (const elem of subset) {
    if (!superset.has(elem)) {
      return false;
    }
  }
  return true;
};

const arePropertiesEqual = <T>(a: T, b: T, key: keyof T, overrideMethods?: CompareMethodCollection<T>): boolean => {
  const overrideCompareKeys = new Set(overrideMethods?.keys() || []);
  const isObject = typeof a[key] === "object";
  if (typeof a[key] !== typeof b[key] && isObject) {
    return false;
  }

  if (overrideCompareKeys.has(key)) {
    return overrideMethods?.get(key)?.(a[key], b[key]) as boolean;
  }

  if (isObject) {
    return areElementsEqual(a[key], b[key]);
  }

  return a[key] === b[key];
};

const areSetsEqual = <T>(setA?: Set<T>, setB?: Set<T>) => {
  if (areBothUndefined(setA, setB) || areBothNull(setA, setB)) {
    return true;
  }
  if (!setB || !setA || setA.size !== setB.size) {
    return false;
  }
  for (const a of setA) {
    if (!setB.has(a)) {
      return false;
    }
  }
  return true;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const areMapsEqual = <K>(mapA?: Map<K, unknown>, mapB?: Map<K, unknown>, overrideCompareMethods?: CompareMethodCollection<any>) => {
  if (areBothUndefined(mapA, mapB) || areBothNull(mapA, mapB)) {
    return true;
  }
  if (!mapB || !mapA || mapA.size !== mapB.size) {
    return false;
  }

  for (const key of mapA.keys()) {
    if (!mapB.has(key)) {
      return false;
    }
  }
  for (const keyValueEntry of mapA.entries()) {
    /* eslint-disable */
    // @ts-ignore
    if (!areElementsEqual(keyValueEntry[1], mapB.get(keyValueEntry[0]), overrideCompareMethods)) {
      /* eslint-enable */
      return false;
    }
  }

  return true;
};

export const areElementsEqual: AreElementsEqualOverload = <T>(
  a?: T,
  b?: T,
  overrideCompareMethods?: CompareMethodCollection<T> | ElementCompareFunction<T>
): boolean => {
  // Both null or undefined
  if (areBothUndefined(a, b) || areBothNull(a, b)) {
    return true;
  }

  // One is null/undefined, the other is not
  if ((!isDefined(a) && b) || (a && !isDefined(b))) {
    return false;
  }

  // Non-objects = direct comparison
  if (typeof a !== "object" && typeof b !== "object") {
    return a === b;
  }

  const isArrayA = Array.isArray(a);
  const isArrayB = Array.isArray(b);

  if ((isArrayA && !isArrayB) || (isArrayB && !isArrayA)) {
    return false;
  }

  if (isArrayA && isArrayB) {
    const isCustomCompareFunction = isFunction(overrideCompareMethods);
    if (a.length !== b.length) {
      return false;
    }
    if (isCustomCompareFunction) {
      for (let indexOfA = 0; indexOfA < a.length; indexOfA++) {
        if (!overrideCompareMethods(a[indexOfA], b[indexOfA])) {
          return false;
        }
      }
      return true;
    }
  }

  if (a instanceof Map && b instanceof Map) {
    return areMapsEqual(a, b, overrideCompareMethods as CompareMethodCollection<T>);
  }

  if (a instanceof Set && b instanceof Set) {
    return areSetsEqual(a, b);
  }

  // Compare deep
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  const keysA = Object.keys(a as {}) as (keyof T)[];
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  const keysB = Object.keys(b as {}) as (keyof T)[];

  if (keysA.length !== keysB.length) {
    return false;
  }

  /* Check if every key in A is in B, and if every valueInA[A] = valueInB[A]
    Delegate the valueInA[A] = valueInB[A] comparison to a function in
    specialComparisonMethods if key A exists in specialComparisonMethodsKeys */
  const setKeysB = new Set(keysB);
  return keysA.every(
    (keyA) =>
      setKeysB.has(keyA) && (isFunction((a as T)[keyA]) || arePropertiesEqual(a as T, b as T, keyA, overrideCompareMethods as CompareMethodCollection<T>))
  );
};
