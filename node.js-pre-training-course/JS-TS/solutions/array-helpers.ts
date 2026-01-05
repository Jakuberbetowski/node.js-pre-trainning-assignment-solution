/* eslint-disable @typescript-eslint/no-unused-vars */
// Task 02: Mini functional–utility library
// All helpers are declared but not implemented.

export function mapArray<T, R>(
    source: readonly T[],
    mapper: (item: T, index: number) => R
): R[] {
    if (source == null) throw new TypeError("source is null or undefined")

    const result: R[] = []
    let index = 0

    for (const item of source) {
        result.push(mapper(item, index))
        index++
    }
    return result;

}

export function filterArray<T>(
    source: readonly T[],
    predicate: (item: T, index: number) => boolean
): T[] {
    if (source == null) throw new TypeError("source is null or undefined")

    const result: T[] = []
    let index = 0

    for (const item of source) {
        if (predicate(item, index)) result.push(item)
        index++
    }

    return result
}

export function reduceArray<T, R>(source: readonly T[], reducer: (acc: R, item: T, index: number) => R, initial: R): R {
    if (source == null) throw new TypeError("source is null or undefined")

    let acc = initial
    let index = 0

    for (const item of source) {
        acc = reducer(acc,item,index)
        index++
    }

    return acc
}

export function partition<T>(source: readonly T[], predicate: (item: T) => boolean): [T[], T[]] {
    if (source == null) throw new TypeError("source is null or undefined")

    const pass: T[] = []
    const fail: T[] = []

    for (const item of source) {
        if (predicate(item)) pass.push(item)
        else fail.push(item)
    }

    return [pass, fail]
}

export function groupBy<T, K extends PropertyKey>(source: readonly T[], keySelector: (item: T) => K): Record<K, T[]> {
    if (source == null) throw new TypeError("source is null or undefined")

    const result = {} as Record<K, T[]>

    for (const item of source) {
        const key = keySelector(item)
        const bucket = result[key]
        if (bucket) bucket.push(item)
        else result[key] = [item]
    }
    return result

}
