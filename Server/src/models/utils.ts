export const isValidUuidV4 = (uuid: string | null): boolean => {
    if (uuid) {
        // https://stackoverflow.com/questions/7905929/how-to-test-valid-uuid-guid
        const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        return uuidV4Regex.test(uuid);
    }
    return false;
}
