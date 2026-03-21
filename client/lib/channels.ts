import { useEffect, useState } from "react"
import { authClient } from "./auth-client"

type channeltype = {
    DateCreated: string,
    discoverable: boolean,
    extradata: any,
    id: string,
    members: any[],
    name: string,
    owner: any,
    parentworkspace: string,
    public: boolean,
    type: string
}


export function useChannels() {
    const reload = () => {
        setChannels({ channels: [], loaded: false, reload })
        getChannels().then((channels) => {
            setChannels({ channels: channels, loaded: true, reload })
        })
    }
    const [channels, setChannels] = useState({ channels: [], loaded: false, reload })
    useEffect(() => {
        getChannels().then((channels) => {
            setChannels({ channels: channels, loaded: true, reload })
        })
    }, [])
    return channels
}

export function getChannels() {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var req = await fetch("/api/channels/list", {
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.json()
        data.forEach((channel: channeltype, index: any) => {
            if (channel.type.split(".")[1] != "channeltype") {
                data.splice(index, 1)
            }
        })
        resolve(data)
    })
}

export function useDirects(standalone: boolean = true) {
    const reload = () => {
        setChannels({ channels: [], loaded: false, reload })
        getDirects(standalone).then((channels) => {
            setChannels({ channels: channels, loaded: true, reload })
        })
    }
    const [channels, setChannels] = useState({ channels: [], loaded: false, reload })
    useEffect(() => {
        getDirects(standalone).then((channels) => {
            setChannels({ channels: channels, loaded: true, reload })
        })
    }, [])
    return channels
}

export function getDirects(standalone: boolean = true) {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var organization = await authClient.organization.getFullOrganization()
        var req = await fetch("/api/channels/list?standalone=" + standalone ? "true" : "false", {
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.json()
        data = data.filter((channel: any) => channel.type.split(".")[1] == "directtype")
        data.forEach((channel: any) => {
            var otheruser = organization.data?.members.find((member: any) => member.user.id != session.data?.user.id)
            channel.name = otheruser?.user.name
        })
        console.log(data)
        resolve(data)
    })
}

export function getChannelInfo(channelid: string) {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var req = await fetch("/api/channel/" + channelid + "/info", {
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.json()
        resolve(data)
    })
}

export function getThreadInfo(channelid: string, messageid: string) {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var req = await fetch("/api/channel/" + channelid + "/message/" + messageid + "/info", {
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.json()
        resolve(data)
    })
}

export function useChannelInfo(channelid: string) {
    const reload = () => {
        setChannelInfo({ channelinfo: {} as channeltype, loaded: false, reload })
        getChannelInfo(channelid).then((channelinfo) => {
            setChannelInfo({ channelinfo: channelinfo, loaded: true, reload })
        })
    }
    const [channelinfo, setChannelInfo] = useState({ channelinfo: {} as channeltype, loaded: false, reload })
    useEffect(() => {
        getChannelInfo(channelid).then((channelinfo) => {
            setChannelInfo({ channelinfo: channelinfo, loaded: true, reload })
        })
    }, [])
    return channelinfo
}

export function useThreadInfo(channelid: string, messageid: string) {
    const reload = () => {
        setThreadInfo({ threadinfo: {}, loaded: false, reload })
        getThreadInfo(channelid, messageid).then((threadinfo) => {
            setThreadInfo({ threadinfo: threadinfo, loaded: true, reload })
        })
    }
    const [threadinfo, setThreadInfo] = useState({ threadinfo: {}, loaded: false, reload })
    useEffect(() => {
        getThreadInfo(channelid, messageid).then((threadinfo) => {
            setThreadInfo({ threadinfo: threadinfo, loaded: true, reload })
        })
    }, [])
    return threadinfo
}


export function getChannelMessages(channelid: string) {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var req = await fetch("/api/channel/" + channelid + "/messages/list", {
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.json()
        resolve(data)
    })
}

export function useChannelMessages(channelid: string) {
    const reload = () => {
        setChannelMessages({ channelmessages: [], loaded: false, reload })
        getChannelMessages(channelid).then((channelmessages) => {
            setChannelMessages({ channelmessages: channelmessages, loaded: true, reload })
        })
    }
    const [channelmessages, setChannelMessages] = useState({ channelmessages: [], loaded: false, reload })
    useEffect(() => {
        getChannelMessages(channelid).then((channelmessages) => {
            setChannelMessages({ channelmessages: channelmessages, loaded: true, reload })
        })
    }, [])
    return channelmessages
}

export function getThreadMessages(channelid: string, messageid: string) {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var req = await fetch("/api/channel/" + channelid + "/thread/" + messageid + "/messages/list", {
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.json()
        resolve(data)
    })
}

export function useThreadMessages(channelid: string, messageid: string) {
    const reload = () => {
        setThreadMessages({ threadmessages: [], loaded: false, reload })
        getThreadMessages(channelid, messageid).then((threadmessages) => {
            setThreadMessages({ threadmessages: threadmessages, loaded: true, reload })
        })
    }
    const [threadmessages, setThreadMessages] = useState({ threadmessages: [], loaded: false, reload })
    useEffect(() => {
        getThreadMessages(channelid, messageid).then((threadmessages) => {
            setThreadMessages({ threadmessages: threadmessages, loaded: true, reload })
        })
    }, [])
    return threadmessages
}

export function createChannel(name: string, standalone: boolean = true) {
    return new Promise(async (resolve, reject) => {
        var session = await authClient.getSession()
        var req = await fetch("/api/channels/create?channelname=" + name.toLowerCase().replaceAll(" ", "_") + "&standalone=" + standalone ? "true" : "false", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + session.data?.session.token
            }
        })
        var data = await req.text()
        console.log(data)
        resolve(data)
    })
}
