/**
 * Foo module
 * @module foo
 */

/** Class description */
export class Bar {
}

/** Exported class expression. */
export const Point = class {
    /**
     * Creates a point.
     * @param {number} x - The x coordinate.
     */
    constructor(x) {
        /** The x coordinate. */
        this.x = x;
    }

    /** Reads the x coordinate. */
    read() {
        return this.x;
    }
};

/** A regular exported constant. */
export const defaultX = 0;
